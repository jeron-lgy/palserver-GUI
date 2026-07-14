export type OnlinePlayer = {
  name: string;
  playerId: string;
  userId: string;
  ip: string;
  ping: number;
  location_x: number;
  location_y: number;
  level: number;
};

export type RawOnlinePlayer = Omit<OnlinePlayer, 'ip'> & {
  ip?: string;
  iP?: string;
};

const normalizeOnlinePlayers = (
  players: RawOnlinePlayer[] = [],
): OnlinePlayer[] =>
  players.map((player) => ({
    ...player,
    ip: player.ip ?? player.iP ?? '',
  }));

export default normalizeOnlinePlayers;
