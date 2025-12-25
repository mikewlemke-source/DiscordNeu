import {
  ActionRowBuilder,
  ApplicationCommandType,
  ApplicationCommandOptionType,
  ButtonBuilder,
  ButtonStyle,
  PermissionFlagsBits,
  StringSelectMenuBuilder,
} from 'discord.js';
import {
  roles,
  structure,
  gameRoles,
  panelLabels,
} from '../../config.js';
import {
  findOrCreateRole,
  findOrCreateCategory,
  findOrCreateChannel,
  buildRulesEmbed,
  buildFaqEmbed,
  buildHubEmbed,
  buildVouchEmbed,
  everyoneDeny,
  staffOverwrites,
} from '../utils/guildTools.js';

const moderationOnlyChannels = ['🛡・STAFF / LOGS'];

async function ensureRoles(guild) {
  const createdRoles = {};
  for (const key of Object.keys(roles)) {
    const roleConfig = roles[key];
    if (roleConfig.optional) continue;
    const role = await findOrCreateRole(guild, roleConfig);
    createdRoles[key] = role;
  }
  return createdRoles;
}

async function ensureGameRoles(guild) {
  for (const game of gameRoles) {
    const existing = guild.roles.cache.find((role) => role.name === game.value);
    if (!existing) {
      await guild.roles.create({ name: game.value, color: game.color ?? undefined });
    }
  }
}

async function ensureCategories(guild, managedRoles) {
  const results = {};
  for (const categoryConfig of structure) {
    const isStaffOnly = moderationOnlyChannels.includes(categoryConfig.name);
    const overwrites = isStaffOnly
      ? [...everyoneDeny(guild), ...staffOverwrites(guild, [roles.admin.name, roles.middleman.name, roles.support?.name].filter(Boolean))]
      : undefined;

    const category = await findOrCreateCategory(guild, categoryConfig.name, overwrites);
    results[categoryConfig.name] = category;

    for (const channelConfig of categoryConfig.channels) {
      const channel = await findOrCreateChannel(guild, category, channelConfig, overwrites);
      if (channelConfig.topic && channel.isTextBased()) {
        await channel.setTopic(channelConfig.topic).catch(() => undefined);
      }
      if (channel.name === '📜rules-disclaimer') {
        const messages = await channel.messages.fetch({ limit: 1 });
        if (messages.size === 0) {
          await channel.send({ embeds: [buildRulesEmbed()] });
        }
        await channel.permissionOverwrites.edit(guild.roles.everyone, {
          SendMessages: false,
        });
      }
      if (channel.name === '📌faq') {
        const messages = await channel.messages.fetch({ limit: 1 });
        if (messages.size === 0) {
          await channel.send({ embeds: [buildFaqEmbed()] });
        }
        await channel.permissionOverwrites.edit(guild.roles.everyone, {
          SendMessages: false,
        });
      }
      if (channel.name === '🍩donutsmp-hub') {
        const messages = await channel.messages.fetch({ limit: 1 });
        if (messages.size === 0) {
          await channel.send({ embeds: [buildHubEmbed()] });
        }
        await channel.permissionOverwrites.edit(guild.roles.everyone, {
          SendMessages: false,
        });
      }
      if (channel.name === '🍩donutsmp-vouch') {
        const messages = await channel.messages.fetch({ limit: 1 });
        if (messages.size === 0) {
          const vouchMessage = await channel.send({ embeds: [buildVouchEmbed()] });
          await vouchMessage.react('👍').catch(() => undefined);
        }
      }
      if (channel.name === '🎫open-ticket') {
        await seedTicketPanel(channel);
      }
      if (channel.name === '✅verify-here') {
        await seedVerifyPanel(channel, managedRoles);
      }
      if (channel.name === '🎮choose-your-games') {
        await seedRoleMenu(channel);
      }
    }
  }
  return results;
}

async function seedVerifyPanel(channel, managedRoles) {
  const lastMessage = await channel.messages.fetch({ limit: 1 });
  if (lastMessage.size > 0) return;
  const button = new ButtonBuilder()
    .setCustomId('verify_user')
    .setLabel(panelLabels.verify)
    .setStyle(ButtonStyle.Success);
  await channel.send({
    content: 'Verify to unlock the server.',
    components: [new ActionRowBuilder().addComponents(button)],
  });

  await channel.permissionOverwrites.edit(managedRoles.unverified.id, {
    ViewChannel: true,
    SendMessages: false,
  });
  await channel.permissionOverwrites.edit(managedRoles.member.id, {
    ViewChannel: true,
  });
}

async function seedRoleMenu(channel) {
  const lastMessage = await channel.messages.fetch({ limit: 1 });
  if (lastMessage.size > 0) return;

  const select = new StringSelectMenuBuilder()
    .setCustomId('game_roles')
    .setPlaceholder('Pick your games & focus')
    .setMinValues(0)
    .setMaxValues(gameRoles.length)
    .addOptions(gameRoles.map((role) => ({ label: role.label, value: role.value })));

  await channel.send({
    content: 'Choose your interests to tailor pings and visibility.',
    components: [new ActionRowBuilder().addComponents(select)],
  });
}

async function seedTicketPanel(channel) {
  const lastMessage = await channel.messages.fetch({ limit: 1 });
  if (lastMessage.size > 0) return;
  const button = new ButtonBuilder()
    .setCustomId('open_ticket')
    .setLabel(panelLabels.openTicket)
    .setStyle(ButtonStyle.Primary);

  await channel.send({
    content: 'Open a secure ticket to trade with a certified middleman.',
    components: [new ActionRowBuilder().addComponents(button)],
  });
}

export const data = {
  name: 'setup-server',
  description: 'Builds the DonutSMP RMT server structure with roles and panels.',
  type: ApplicationCommandType.ChatInput,
  defaultMemberPermissions: PermissionFlagsBits.Administrator,
  options: [
    {
      name: 'with-optional-roles',
      description: 'Include optional branding roles (OG, Support)',
      type: ApplicationCommandOptionType.Boolean,
      required: false,
    },
  ],
};

export async function execute(interaction) {
  await interaction.deferReply({ ephemeral: true });
  const includeOptionalRoles = interaction.options.getBoolean('with-optional-roles') ?? false;
  const managedRoles = await ensureRoles(interaction.guild);

  if (includeOptionalRoles) {
    for (const key of Object.keys(roles)) {
      const roleConfig = roles[key];
      if (!roleConfig.optional) continue;
      await findOrCreateRole(interaction.guild, roleConfig);
    }
  }

  await ensureGameRoles(interaction.guild);
  await ensureCategories(interaction.guild, managedRoles);
  await interaction.editReply('Server structure refreshed. Panels and embeds are live.');
}
