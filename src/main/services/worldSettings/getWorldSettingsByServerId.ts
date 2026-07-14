import path from 'path';
import { USER_SERVER_INSTANCES_PATH } from '../../constant';
import fsc from 'fs';
import readWorldSettingsini from './readWorldSettingsini';
import getDefaultWorldSettings from './getDefaultWorldSettings';

export default async (serverId: string) => {
  const serverPath = path.join(USER_SERVER_INSTANCES_PATH, serverId, 'server');
  const worldSettingsPath = path.join(
    serverPath,
    'Pal/Saved/Config/WindowsServer/PalWorldSettings.ini',
  );

  const defaultWorldSettings = await getDefaultWorldSettings(serverPath);

  if (fsc.existsSync(worldSettingsPath)) {
    const worldSetting = await readWorldSettingsini(worldSettingsPath);
    return { ...defaultWorldSettings, ...worldSetting };
  }
  return defaultWorldSettings;
};
