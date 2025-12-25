# Donut Ledger Setup Bot

A focused Discord bot (Node.js + discord.js v14) that builds a professional DonutSMP Real-Money-Trading server with minimal, high-trust structure. It handles verification, role menus, ticket + middleman flow, temp voice channels, AFK moves, and embeds the RMT playbook automatically.

## Quick start
1. Install dependencies
   ```bash
   npm install
   ```
2. Create a `.env` file
   ```env
   DISCORD_TOKEN=your_bot_token
   CLIENT_ID=your_application_id
   GUILD_ID=optional_guild_id_for_dev
   ```
3. Run the bot
   ```bash
   npm start
   ```

## Slash commands
- `/setup-server` — creates roles, categories, channels, embeds, verification panel, role select, and ticket button. Optional flag `with-optional-roles` adds OG and Support cosmetic roles.

## Core features
- **Verification**: Button gives `Member`, removes `Unverified`, and prevents unverified chatting elsewhere.
- **Role menu**: Select interests (DonutSMP, Minecraft, RMT-Only) with re-toggle support.
- **Ticket & middleman flow**: Ticket button creates private channels, seeds a detail template, thread, and provides action buttons that log into `📂rmt-logs`.
- **Temp voice & AFK**: Joining `➕ Create Voice` spawns a private VC that auto-deletes when empty; inactive self-muted/deafened users get moved to `💤 AFK` after the configured timeout.
- **RMT hub**: Auto-embeds safety, FAQ, vouch board, and hub manifesto in the designated channels with read-only locks.

## Why this build is the "best" fit for DonutSMP RMT
- **Minimal, trust-first layout**: Only the channels needed for onboarding, community, RMT, and staff logs are created, matching the high-trust brand goal without clutter.
- **Config-driven flexibility**: Roles, categories, embeds, AFK timing, and panel labels live in `config.js`, so you can adjust branding or scope without code edits.
- **Re-runnable setup**: Every structure operation uses find-or-create logic, so re-running `/setup-server` safely repairs the server without duplicates.
- **Focused QoL automation**: Verification buttons, role selects, ticket workflow, and temp voice/AFK handling are handled by the bot, leaving moderation and anti-raid to external premium bots if desired.

## Configuration
All structure and wording live in `config.js`:
- `roles` & `gameRoles`: names, colors, permissions.
- `structure`: categories and channel layout.
- `embeds`: rules, FAQ, hub, and vouch content.
- `afkConfig` & `voice`: AFK timeout minutes, voice templates, and AFK channel name.
- `panelLabels`, `ticketMessages`, `onboarding`, `loggingChannels`: UI and logging strings.

The bot uses `find-or-create` logic to be re-runnable without duplicating channels or roles.
