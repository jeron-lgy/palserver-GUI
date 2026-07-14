import { ipcMain } from 'electron';
import Channels from '../../channels';
import { getRunningServerStates } from '../../../services/runningServers/runningServerState';

ipcMain.handle(Channels.getRunningServers, async () => {
  const states = await getRunningServerStates();
  return states.map(({ serverId, processId, queryPort }) => ({
    serverId,
    processId,
    queryPort,
  }));
});
