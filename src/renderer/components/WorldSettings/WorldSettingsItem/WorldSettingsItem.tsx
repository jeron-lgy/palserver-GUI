/* eslint-disable no-nested-ternary */

import { Select, Slider, Switch, TextField, Theme } from '@radix-ui/themes';
import useTranslation from '../../../hooks/translation/useTranslation';
import { worldSettingsOptions } from '../settings';
import trimWorldSettingsString from '../../../../utils/trimWorldSettingsString';

function WorldSettingsItem({
  id,
  worldSettings,
  setWorldSettings,
}: {
  id: string;
  worldSettings: Record<string, any>;
  setWorldSettings: (settings: Record<string, any>) => void;
}) {
  const { t } = useTranslation();
  const definition = worldSettingsOptions[id];
  const currentValue = worldSettings[id] ?? definition.default;
  const numericValue = Number(currentValue ?? 0);
  const isText =
    definition.type === 'text' || definition.type === 'quoted_text';

  return (
    <div key={id} className="w-full flex items-center gap-4">
      <label className="w-80">{t(id)}：</label>
      {!isText && definition.type !== 'options' && (
        <div className="w-14">
          {definition.type === 'switch' ? (
            t(currentValue ? 'SwitchOn' : 'SwitchOff')
          ) : (
            <div className="font-mono">
              <Theme
                appearance="dark"
                style={{ background: 'inherit', fontFamily: 'inherit' }}
              >
                <TextField.Root
                  style={{
                    fontFamily: 'inherit',
                    fontSize: 16,
                    width: 60,
                  }}
                  size="1"
                  type="number"
                  value={numericValue}
                  onChange={(e) => {
                    setWorldSettings({
                      ...worldSettings,
                      [id]: Number(e.target.value),
                    });
                  }}
                />
              </Theme>
            </div>
          )}
        </div>
      )}
      {definition.type === 'switch' && (
        <Switch
          variant="classic"
          checked={Boolean(currentValue)}
          onCheckedChange={(v) => {
            setWorldSettings({
              ...worldSettings,
              [id]: v,
            });
          }}
        />
      )}
      {definition.type === 'options' && (
        <Select.Root
          size="2"
          value={String(currentValue ?? '')}
          onValueChange={(v) => {
            setWorldSettings({
              ...worldSettings,
              [id]: v,
            });
          }}
        >
          <Select.Trigger />
          <Select.Content>
            <Select.Group>
              {definition.range.map((option: string | number) => (
                <Select.Item key={String(option)} value={String(option)}>
                  {definition.noTranslate ? option : t(`${id}_${option}`)}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select.Root>
      )}
      {isText && (
        <Theme appearance="dark" style={{ background: 'inherit' }}>
          <TextField.Root
            size="1"
            value={
              definition.type === 'quoted_text'
                ? trimWorldSettingsString(String(currentValue ?? ''))
                : String(currentValue ?? '')
            }
            onChange={(event) => {
              const value =
                definition.type === 'quoted_text'
                  ? `"${event.target.value.replaceAll('"', '')}"`
                  : event.target.value;
              setWorldSettings({ ...worldSettings, [id]: value });
            }}
            style={{ fontFamily: 'inherit', fontSize: 14, width: 320 }}
          />
        </Theme>
      )}
      {(definition.type === 'num' || definition.type === 'num_10') && (
        <Slider
          size="1"
          min={definition.range[0]}
          max={definition.range[1]}
          value={[definition.type === 'num' ? numericValue : numericValue * 10]}
          onValueChange={(v) => {
            setWorldSettings({
              ...worldSettings,
              [id]: definition.type === 'num' ? v[0] : v[0] / 10,
            });
          }}
          className="flex-1"
        />
      )}
    </div>
  );
}
export default WorldSettingsItem;
