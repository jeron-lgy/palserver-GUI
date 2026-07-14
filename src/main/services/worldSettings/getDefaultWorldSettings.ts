import fsc from 'fs';
import path from 'path';
import readWorldSettingsini from './readWorldSettingsini';

export default async function getDefaultWorldSettings(serverPath: string) {
  const defaultSettingsPath = path.join(
    serverPath,
    'DefaultPalWorldSettings.ini',
  );

  if (!fsc.existsSync(defaultSettingsPath)) return {};

  return readWorldSettingsini(defaultSettingsPath);
}
