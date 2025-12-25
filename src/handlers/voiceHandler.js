import { voice, afkConfig } from '../../config.js';

const tempVoiceMap = new Map();
const afkTimers = new Map();

export async function handleVoiceState(oldState, newState) {
  await handleTempVoice(oldState, newState);
  await handleAfkMove(oldState, newState);
}

async function handleTempVoice(oldState, newState) {
  const createChannel = newState.guild.channels.cache.find(
    (ch) => ch.name === voice.createChannelName && ch.type === newState.channel?.type,
  );
  if (newState.channelId && newState.channel && createChannel && newState.channelId === createChannel.id) {
    const channelName = voice.template.replace('{user}', newState.member.displayName);
    const category = createChannel.parent ?? undefined;
    const tempChannel = await newState.guild.channels.create({
      name: channelName,
      type: createChannel.type,
      parent: category?.id,
      permissionOverwrites: createChannel.permissionOverwrites.cache.map((ow) => ({
        id: ow.id,
        allow: ow.allow.bitfield,
        deny: ow.deny.bitfield,
      })),
    });
    tempVoiceMap.set(tempChannel.id, newState.member.id);
    await newState.member.voice.setChannel(tempChannel).catch(() => undefined);
  }

  if (oldState.channelId && tempVoiceMap.has(oldState.channelId)) {
    const channel = oldState.guild.channels.cache.get(oldState.channelId);
    if (channel && channel.members.size === 0) {
      tempVoiceMap.delete(oldState.channelId);
      await channel.delete().catch(() => undefined);
    }
  }
}

async function handleAfkMove(oldState, newState) {
  const afkChannel = newState.guild.channels.cache.find((ch) => ch.name === voice.afkChannelName);
  if (!afkChannel) return;
  const memberId = newState.id;

  const isInactive = newState.selfMute || newState.selfDeaf || newState.serverDeaf || newState.serverMute;
  if (newState.channelId && isInactive && newState.channelId !== afkChannel.id) {
    clearTimeout(afkTimers.get(memberId));
    const timer = setTimeout(async () => {
      const currentState = newState.guild.members.cache.get(memberId)?.voice;
      if (currentState?.channelId && currentState.channelId !== afkChannel.id) {
        await currentState.setChannel(afkChannel).catch(() => undefined);
      }
    }, afkConfig.timeoutMinutes * 60 * 1000);
    afkTimers.set(memberId, timer);
  } else {
    clearTimeout(afkTimers.get(memberId));
    afkTimers.delete(memberId);
  }
}
