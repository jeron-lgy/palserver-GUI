import normalizeOnlinePlayers, {
  RawOnlinePlayer,
} from '../renderer/hooks/server/players/normalizeOnlinePlayers';

const playerBase = {
  name: 'player',
  playerId: '1',
  userId: 'steam_1',
  ping: 10,
  location_x: 0,
  location_y: 0,
  level: 1,
};

describe('normalizeOnlinePlayers', () => {
  it('maps the Palworld 1.0 iP field to the GUI ip field', () => {
    const players: RawOnlinePlayer[] = [{ ...playerBase, iP: '127.0.0.1' }];

    expect(normalizeOnlinePlayers(players)[0].ip).toBe('127.0.0.1');
  });

  it('keeps the documented lowercase ip field when present', () => {
    const players: RawOnlinePlayer[] = [{ ...playerBase, ip: '10.0.0.2' }];

    expect(normalizeOnlinePlayers(players)[0].ip).toBe('10.0.0.2');
  });

  it('uses an empty string when the server omits both fields', () => {
    expect(normalizeOnlinePlayers([{ ...playerBase }])[0].ip).toBe('');
  });
});
