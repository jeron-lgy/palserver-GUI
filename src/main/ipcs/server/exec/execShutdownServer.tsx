import { ipcMain } from 'electron';
import Channels from '../../channels';
import getWorldSettingsByServerId from '../../../services/worldSettings/getWorldSettingsByServerId';
import trimWorldSettingsString from '../../../../utils/trimWorldSettingsString';
import sendCommand from '../../../utils/rcon/sendCommand';
import { removeRunningServerState } from '../../../services/runningServers/runningServerState';

ipcMain.on(Channels.execShutdownServer, async (event, serverId, processId) => {
  const worldSettings = await getWorldSettingsByServerId(serverId);
  const serverOptions = {
    ipAddress: '127.0.0.1',
    port: worldSettings.RCONPort,
    password: trimWorldSettingsString(worldSettings.AdminPassword),
  };
  const isEnabledRCON = worldSettings.RCONEnabled;

  try {
    // 存檔
    await sendCommand(serverOptions, 'save');
    if (isEnabledRCON) {
      // 執行 rcon 關閉伺服器
      await sendCommand(serverOptions, 'shutdown 1');
    } else {
      process.kill(processId);
    }
  } catch (e) {
    try {
      process.kill(processId);
    } catch {
      // The process may already have exited.
    }
  } finally {
    await removeRunningServerState(serverId, processId);
    event.reply(Channels.execStartServerReply.EXIT, serverId, processId);
  }
});
