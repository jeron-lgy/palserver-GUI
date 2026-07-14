import fs from 'fs/promises';
import path from 'path';
import { USER_SERVER_INSTANCES_PATH } from '../../constant';

export type RunningServerState = {
  serverId: string;
  processId: number;
  queryPort: number;
  startedAt: number;
};

const statePath = (serverId: string) =>
  path.join(USER_SERVER_INSTANCES_PATH, serverId, '.running-server.json');

export async function writeRunningServerState(
  state: Omit<RunningServerState, 'startedAt'>,
) {
  await fs.writeFile(
    statePath(state.serverId),
    JSON.stringify({ ...state, startedAt: Date.now() }, null, 2),
    'utf-8',
  );
}

export async function removeRunningServerState(
  serverId: string,
  processId?: number,
) {
  const filePath = statePath(serverId);

  try {
    if (typeof processId === 'number') {
      const current = JSON.parse(
        await fs.readFile(filePath, 'utf-8'),
      ) as RunningServerState;
      if (current.processId !== processId) return;
    }
    await fs.unlink(filePath);
  } catch (error: any) {
    if (error?.code !== 'ENOENT') throw error;
  }
}

export async function getRunningServerStates() {
  let entries;
  try {
    entries = await fs.readdir(USER_SERVER_INSTANCES_PATH, {
      withFileTypes: true,
    });
  } catch {
    return [];
  }

  const states = await Promise.all(
    entries
      .filter((entry) => entry.isDirectory())
      .map(async (entry) => {
        try {
          const state = JSON.parse(
            await fs.readFile(statePath(entry.name), 'utf-8'),
          ) as RunningServerState;

          if (
            state.serverId !== entry.name ||
            !Number.isInteger(state.processId) ||
            !Number.isInteger(state.queryPort)
          ) {
            throw new Error('Invalid running-server state');
          }

          process.kill(state.processId, 0);
          return state;
        } catch {
          await removeRunningServerState(entry.name);
          return undefined;
        }
      }),
  );

  return states.filter(
    (state): state is RunningServerState => typeof state !== 'undefined',
  );
}
