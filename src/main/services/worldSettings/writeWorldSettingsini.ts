import fs from 'fs/promises';
import palServerSettingConverter from '../../utils/palServerSettingConverter';

export default async function writeWorldSettingsini(
  worldOptionsiniPath: string,
  worldOptionsiniJson: any,
) {
  const worldOptionsiniText = [
    '[/Script/Pal.PalGameWorldSettings]',
    `OptionSettings=${palServerSettingConverter.format(worldOptionsiniJson)}`,
    '',
  ].join('\n');

  await fs.writeFile(worldOptionsiniPath, worldOptionsiniText, {
    encoding: 'utf-8',
  });
}
