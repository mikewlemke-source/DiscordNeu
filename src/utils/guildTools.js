import {
  ChannelType,
  EmbedBuilder,
  PermissionFlagsBits,
} from 'discord.js';
import { embeds } from '../../config.js';

const typeMap = {
  GUILD_TEXT: ChannelType.GuildText,
  GUILD_VOICE: ChannelType.GuildVoice,
};

export async function findOrCreateRole(guild, roleConfig) {
  const existing = guild.roles.cache.find((role) => role.name === roleConfig.name);
  if (existing) return existing;

  return guild.roles.create({
    name: roleConfig.name,
    color: roleConfig.color,
    permissions: roleConfig.permissions,
    mentionable: roleConfig.mentionable ?? false,
    hoist: roleConfig.hoist ?? false,
  });
}

export async function findOrCreateCategory(guild, name, overwrites = []) {
  const existing = guild.channels.cache.find(
    (channel) => channel.type === ChannelType.GuildCategory && channel.name === name,
  );
  if (existing) return existing;

  return guild.channels.create({
    name,
    type: ChannelType.GuildCategory,
    permissionOverwrites: overwrites,
  });
}

export async function findOrCreateChannel(guild, category, channelConfig, overwrites = []) {
  const resolvedType = typeMap[channelConfig.type];
  const existing = guild.channels.cache.find(
    (channel) => channel.name === channelConfig.name && channel.parentId === category.id,
  );
  if (existing) return existing;

  return guild.channels.create({
    name: channelConfig.name,
    type: resolvedType,
    parent: category,
    topic: channelConfig.topic,
    permissionOverwrites: overwrites,
  });
}

export function baseThreadConfig(member) {
  return {
    name: `Thread | ${member.displayName}`,
    autoArchiveDuration: 1440,
    reason: 'Auto thread for request',
  };
}

export function buildRulesEmbed() {
  return new EmbedBuilder()
    .setColor('#e17055')
    .setTitle(embeds.rules.title)
    .setDescription(embeds.rules.description);
}

export function buildFaqEmbed() {
  const embed = new EmbedBuilder()
    .setColor('#0984e3')
    .setTitle(embeds.faq.title);
  embeds.faq.fields.forEach((field) => embed.addFields(field));
  return embed;
}

export function buildHubEmbed() {
  const embed = new EmbedBuilder()
    .setColor('#fd79a8')
    .setTitle(embeds.donutsmpHub.title)
    .setDescription(embeds.donutsmpHub.description);
  embeds.donutsmpHub.fields.forEach((field) => embed.addFields(field));
  if (embeds.donutsmpHub.footer) {
    embed.setFooter({ text: embeds.donutsmpHub.footer });
  }
  return embed;
}

export function buildVouchEmbed() {
  return new EmbedBuilder()
    .setColor('#f1c40f')
    .setTitle(embeds.vouch.title)
    .setDescription(embeds.vouch.description);
}

export function staffOverwrites(guild, staffRoles) {
  return staffRoles
    .map((roleName) => guild.roles.cache.find((role) => role.name === roleName))
    .filter(Boolean)
    .map((role) => ({ id: role.id, allow: [PermissionFlagsBits.ViewChannel] }));
}

export function everyoneDeny(guild) {
  return [
    {
      id: guild.roles.everyone,
      deny: [PermissionFlagsBits.ViewChannel],
    },
  ];
}
