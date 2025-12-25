import 'dotenv/config';
import { Client, Collection, Events, GatewayIntentBits, Partials, REST, Routes } from 'discord.js';
import { onboarding } from './config.js';
import * as setupServer from './src/commands/setupServer.js';
import { interactionHandler } from './src/handlers/interactionHandler.js';
import { handleVoiceState } from './src/handlers/voiceHandler.js';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel],
});

client.commands = new Collection();
client.commands.set(setupServer.data.name, setupServer);

async function registerCommands() {
  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
  const payload = [setupServer.data];
  if (process.env.GUILD_ID) {
    await rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID), {
      body: payload,
    });
  } else {
    await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), { body: payload });
  }
}

client.once(Events.ClientReady, async () => {
  console.log(`Ready as ${client.user.tag}`);
  await registerCommands();
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (interaction.isChatInputCommand()) {
    const command = client.commands.get(interaction.commandName);
    if (!command) return;
    await command.execute(interaction);
    return;
  }

  await interactionHandler(interaction);
});

client.on(Events.GuildMemberAdd, async (member) => {
  const unverifiedRole = member.guild.roles.cache.find((role) => role.name === 'Unverified');
  if (unverifiedRole) {
    await member.roles.add(unverifiedRole).catch(() => undefined);
  }
  if (onboarding.enabled) {
    await member.send(onboarding.message).catch(() => undefined);
  }
});

client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
  await handleVoiceState(oldState, newState);
});

client.login(process.env.DISCORD_TOKEN);
