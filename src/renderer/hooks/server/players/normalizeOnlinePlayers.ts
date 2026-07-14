export type OnlinePlayer = {
  name: string;
  accountName?: string;
  playerId: string;
  userId: string;
  ip: string;
  ping: number;
  location_x: number;
  location_y: number;
  level: number;
  building_count?: number;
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
