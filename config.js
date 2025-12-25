import { Colors, PermissionFlagsBits } from 'discord.js';

export const roles = {
  admin: {
    name: 'Admin',
    color: Colors.Red,
    permissions: [PermissionFlagsBits.Administrator],
    hoist: true,
  },
  middleman: {
    name: 'Middleman',
    color: Colors.Purple,
    permissions: [PermissionFlagsBits.ManageChannels, PermissionFlagsBits.ManageMessages, PermissionFlagsBits.MuteMembers, PermissionFlagsBits.DeafenMembers, PermissionFlagsBits.ViewAuditLog],
    hoist: true,
  },
  trustedSeller: {
    name: 'Trusted Seller',
    color: Colors.Gold,
    permissions: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.EmbedLinks],
  },
  member: {
    name: 'Member',
    color: Colors.Blue,
    permissions: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.EmbedLinks, PermissionFlagsBits.UseApplicationCommands],
  },
  unverified: {
    name: 'Unverified',
    color: Colors.DarkButNotBlack,
    permissions: [],
  },
  og: {
    name: 'OG',
    color: Colors.Orange,
    permissions: [],
    mentionable: true,
    optional: true,
  },
  support: {
    name: 'Support',
    color: Colors.DarkAqua,
    permissions: [PermissionFlagsBits.ManageMessages, PermissionFlagsBits.ManageThreads],
    optional: true,
  },
};

export const gameRoles = [
  { label: 'DonutSMP', value: 'DonutSMP', color: Colors.Blurple },
  { label: 'Minecraft', value: 'Minecraft', color: Colors.Green },
  { label: 'RMT-Only', value: 'RMT-Only', color: Colors.DarkGold },
];

export const structure = [
  {
    name: '📘・INFO',
    channels: [
      { name: '📜rules-disclaimer', type: 'GUILD_TEXT', topic: 'Server rules, safety and disclaimers.' },
      { name: '📢announcements', type: 'GUILD_TEXT', topic: 'Official news and partner drops.' },
      { name: '📌faq', type: 'GUILD_TEXT', topic: 'How-To-Trade and security guidelines.' },
    ],
  },
  {
    name: '✅・VERIFY & ROLES',
    channels: [
      { name: '✅verify-here', type: 'GUILD_TEXT', topic: 'Verify to access the server.' },
      { name: '🎮choose-your-games', type: 'GUILD_TEXT', topic: 'Pick your interests.' },
    ],
  },
  {
    name: '💬・COMMUNITY',
    channels: [
      { name: '💬general-chat', type: 'GUILD_TEXT', topic: 'Keep it respectful and concise.' },
      { name: '📷media', type: 'GUILD_TEXT', topic: 'Showcase trades, builds and wins.' },
      { name: '📈trading-talk', type: 'GUILD_TEXT', topic: 'Price checks and market meta.' },
    ],
  },
  {
    name: '💰・DONUTSMP-RMT',
    channels: [
      { name: '🍩donutsmp-hub', type: 'GUILD_TEXT', topic: 'Central DonutSMP trading hub.' },
      { name: '🍩donutsmp-vouch', type: 'GUILD_TEXT', topic: 'Vouch & trustboard.' },
      { name: '🍩donutsmp-mm-requests', type: 'GUILD_TEXT', topic: 'Request a middleman.' },
      { name: '🍩donutsmp-elytra', type: 'GUILD_TEXT', topic: 'Elytra and flight gear trades.' },
      { name: '🍩donutsmp-ig-money', type: 'GUILD_TEXT', topic: 'In-game currency trades.' },
      { name: '🍩donutsmp-spawners', type: 'GUILD_TEXT', topic: 'Spawner listings.' },
      { name: '🍩donutsmp-pvp-gear', type: 'GUILD_TEXT', topic: 'PvP gear and sets.' },
      { name: '🍩donutsmp-farms', type: 'GUILD_TEXT', topic: 'Farm builds and automation.' },
    ],
  },
  {
    name: '🎫・TICKETS',
    channels: [
      { name: '🎫open-ticket', type: 'GUILD_TEXT', topic: 'Open a secure ticket with a middleman.' },
    ],
  },
  {
    name: '🔊・VOICE',
    channels: [
      { name: '➕ Create Voice', type: 'GUILD_VOICE' },
      { name: '🎮Gaming 1', type: 'GUILD_VOICE' },
      { name: '🎮Gaming 2', type: 'GUILD_VOICE' },
      { name: '💤 AFK', type: 'GUILD_VOICE' },
    ],
  },
  {
    name: '🛡・STAFF / LOGS',
    channels: [
      { name: '📝staff-chat', type: 'GUILD_TEXT' },
      { name: '📂mod-logs', type: 'GUILD_TEXT' },
      { name: '📂rmt-logs', type: 'GUILD_TEXT' },
      { name: '⚠️reports', type: 'GUILD_TEXT' },
    ],
  },
];

export const afkConfig = {
  timeoutMinutes: 10,
};

export const embeds = {
  rules: {
    title: 'Stay Safe. Trade Smart.',
    description:
      'Use a middleman for every deal. No IRL chargebacks. Respect DonutSMP and Discord ToS. Keep proof of trades and never rush payments.',
  },
  faq: {
    title: 'How to trade without getting burned',
    fields: [
      { name: '1) Verify & Read the Hub', value: 'Get verified, pick your roles, read the DonutSMP hub with the safety checklist.' },
      { name: '2) Open a Ticket', value: 'Use the ticket panel to request a middleman. Share IGN, platform, and deal volume.' },
      { name: '3) Log Everything', value: 'Keep screenshots or clips. Use the vouch channel after completed trades.' },
      { name: 'Security', value: 'No crypto refunds, no PayPal F&F reversals, no third-party links. Report suspicious DMs to staff.' },
    ],
  },
  donutsmpHub: {
    title: 'Donut Ledger | High-Tier Trading',
    description:
      'Central hub for DonutSMP RMT. Browse categories, open tickets for MM support, and read the safety manifest.',
    fields: [
      { name: 'Catalog', value: 'Elytra • IG Money • Spawners • PvP Gear • Farms' },
      { name: 'Middleman First', value: 'Every significant deal should use a certified Middleman. Ask in 🍩donutsmp-mm-requests.' },
      { name: 'Vouching', value: 'Post proof of completed trades in 🍩donutsmp-vouch. Mention Trusted Sellers when applicable.' },
      { name: 'Reports', value: 'Open a ticket or DM staff if you suspect scams. Logs are kept in 📂rmt-logs.' },
    ],
    footer: 'Donut Ledger | High-Tier Trading',
  },
  vouch: {
    title: 'Trade Vouches',
    description: 'Post one embed per vouch. Include IGN, deal size, timestamp, and participants. React with 👍 if confirmed.',
  },
};

export const ticketMessages = {
  opening: {
    title: 'Ticket Opened',
    description: 'Please provide the details to speed things up.',
    fields: [
      { name: 'IGN & Platform', value: 'Example: DonutSMP Java / Bedrock' },
      { name: 'Deal Type & Volume', value: 'E.g. Spawners, IG Money, Elytra - include price.' },
      { name: 'Participants', value: 'Buyer(s), Seller(s), and any Trusted Sellers involved.' },
    ],
  },
};

export const loggingChannels = {
  rmt: '📂rmt-logs',
  moderation: '📂mod-logs',
};

export const onboarding = {
  enabled: true,
  message: 'Welcome to Donut Ledger. Verify in #✅verify-here, pick your roles, and read the DonutSMP hub before trading.',
};

export const panelLabels = {
  verify: 'Tap to Verify',
  openTicket: 'Open Ticket',
  ticketActions: [
    { id: 'buyer_ready', label: 'Buyer ready', style: 'PRIMARY' },
    { id: 'seller_ready', label: 'Seller ready', style: 'PRIMARY' },
    { id: 'payment_sent', label: 'Payment sent', style: 'SUCCESS' },
    { id: 'item_delivered', label: 'Item delivered', style: 'SUCCESS' },
    { id: 'deal_completed', label: 'Deal completed', style: 'SECONDARY' },
    { id: 'cancel_dispute', label: 'Cancel / Dispute', style: 'DANGER' },
  ],
};

export const permissions = {
  staffOnly: [PermissionFlagsBits.ManageGuild],
};

export const voice = {
  createChannelName: '➕ Create Voice',
  template: '🔊 | {user}',
  afkChannelName: '💤 AFK',
};

export const tokens = {
  // token and guild ids are provided via environment variables
};
