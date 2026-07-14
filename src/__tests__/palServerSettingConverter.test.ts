import palServerSettingConverter from '../main/utils/palServerSettingConverter';

describe('palServerSettingConverter', () => {
  it('parses nested lists and quoted commas without creating fake settings', () => {
    const settings = palServerSettingConverter.parse(
      '(CrossplayPlatforms=(Steam,Xbox,PS5,Mac),DenyTechnologyList=("PALBOX","RepairBench"),ServerName="A=B, C",PhysicsActiveDropItemMaxNum=-1,RCONEnabled=True)',
    );

    expect(settings).toEqual({
      CrossplayPlatforms: '(Steam,Xbox,PS5,Mac)',
      DenyTechnologyList: '("PALBOX","RepairBench")',
      ServerName: '"A=B, C"',
      PhysicsActiveDropItemMaxNum: -1,
      RCONEnabled: true,
    });
    expect(settings).not.toHaveProperty('Xbox');
  });

  it('round-trips Palworld 1.0 structured values', () => {
    const source =
      '(RandomizerSeed="",CrossplayPlatforms=(Steam,Xbox,PS5,Mac),DenyTechnologyList=,bAllowGlobalPalboxImport=False)';

    expect(
      palServerSettingConverter.format(palServerSettingConverter.parse(source)),
    ).toBe(source);
  });

  it('returns an empty object for an empty setting value', () => {
    expect(palServerSettingConverter.parse('')).toEqual({});
  });
});
