import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  EmbedBuilder,
  PermissionFlagsBits,
  StringSelectMenuBuilder,
} from 'discord.js';
import { gameRoles, panelLabels, ticketMessages, loggingChannels, roles } from '../../config.js';
import { baseThreadConfig } from '../utils/guildTools.js';

async function handleVerification(interaction) {
  const member = interaction.member;
  const memberRole = interaction.guild.roles.cache.find((role) => role.name === roles.member.name);
  const unverifiedRole = interaction.guild.roles.cache.find((role) => role.name === roles.unverified.name);
  if (!memberRole) {
    await interaction.reply({ content: 'Member role is missing. Run /setup-server again.', ephemeral: true });
    return;
  }

  await member.roles.add(memberRole).catch(() => undefined);
  if (unverifiedRole) {
    await member.roles.remove(unverifiedRole).catch(() => undefined);
  }
  await interaction.reply({ content: 'Du bist jetzt verifiziert. Willkommen bei Donut Ledger.', ephemeral: true });
}

async function handleRoleMenu(interaction) {
  const selected = interaction.values;
  const guildRoles = interaction.guild.roles.cache;
  const assignables = gameRoles.map((role) => role.value);
  for (const value of assignables) {
    const discordRole = guildRoles.find((r) => r.name === value);
    if (!discordRole) continue;
    if (selected.includes(value)) {
      await interaction.member.roles.add(discordRole).catch(() => undefined);
    } else {
      await interaction.member.roles.remove(discordRole).catch(() => undefined);
    }
  }
  await interaction.reply({ content: 'Rollen aktualisiert.', ephemeral: true });
}

async function createTicketChannel(interaction) {
  const category = interaction.guild.channels.cache.find(
    (ch) => ch.type === ChannelType.GuildCategory && ch.name.startsWith('🎫'),
  );
  if (!category) {
    await interaction.reply({ content: 'Ticket-Kategorie fehlt. Bitte /setup-server ausführen.', ephemeral: true });
    return;
  }
  const middlemanRole = interaction.guild.roles.cache.find((role) => role.name === roles.middleman.name);
  const adminRole = interaction.guild.roles.cache.find((role) => role.name === roles.admin.name);

  const channel = await interaction.guild.channels.create({
    name: `ticket-${interaction.user.username}`,
    type: ChannelType.GuildText,
    parent: category.id,
    permissionOverwrites: [
      { id: interaction.guild.roles.everyone, deny: [PermissionFlagsBits.ViewChannel] },
      { id: interaction.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
      middlemanRole
        ? { id: middlemanRole.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] }
        : null,
      adminRole ? { id: adminRole.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] } : null,
    ].filter(Boolean),
  });

  const embed = new EmbedBuilder()
    .setColor('#00cec9')
    .setTitle(ticketMessages.opening.title)
    .setDescription(ticketMessages.opening.description)
    .addFields(ticketMessages.opening.fields)
    .setFooter({ text: `Opened by ${interaction.user.tag}` });

  const actions = new ActionRowBuilder().addComponents(
    panelLabels.ticketActions.map((action) =>
      new ButtonBuilder()
        .setCustomId(`ticket_${action.id}`)
        .setLabel(action.label)
        .setStyle(ButtonStyle[action.style.charAt(0) + action.style.slice(1).toLowerCase()]),
    ),
  );

  const prompt = await channel.send({
    content: `${interaction.user}, bitte fülle die Vorlage aus. Middlemen werden hier benachrichtigt.`,
    embeds: [embed],
    components: [actions],
  });
  await prompt.startThread(baseThreadConfig(interaction.member)).catch(() => undefined);

  await interaction.reply({ content: `Ticket erstellt: ${channel}`, ephemeral: true });
}

function formatLogEmbed(user, status) {
  return new EmbedBuilder()
    .setColor('#6c5ce7')
    .setTitle('Ticket Status aktualisiert')
    .setDescription(`${user} setzte den Status auf **${status}**`)
    .setTimestamp();
}

async function logTicket(interaction, status) {
  const logChannel = interaction.guild.channels.cache.find((ch) => ch.name === loggingChannels.rmt);
  if (!logChannel) return;
  const embed = formatLogEmbed(interaction.user, status);
  await logChannel.send({ embeds: [embed] });
}

async function handleTicketAction(interaction, statusLabel) {
  await interaction.reply({ content: `Status auf **${statusLabel}** gesetzt.`, ephemeral: true });
  await logTicket(interaction, statusLabel);
}

export async function interactionHandler(interaction) {
  if (!interaction.isButton() && !interaction.isStringSelectMenu()) return;

  if (interaction.isButton()) {
    if (interaction.customId === 'verify_user') {
      await handleVerification(interaction);
      return;
    }
    if (interaction.customId === 'open_ticket') {
      await createTicketChannel(interaction);
      return;
    }
    if (interaction.customId.startsWith('ticket_')) {
      const status = interaction.customId.replace('ticket_', '').replace('_', ' ');
      const matching = panelLabels.ticketActions.find((action) => action.id === status.replace(' ', '_'));
      const label = matching?.label ?? status;
      await handleTicketAction(interaction, label);
      return;
    }
  }

  if (interaction.isStringSelectMenu() && interaction.customId === 'game_roles') {
    await handleRoleMenu(interaction);
  }
}
