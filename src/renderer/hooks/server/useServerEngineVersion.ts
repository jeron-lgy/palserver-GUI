import useLocalState from '../useLocalState';

const useServerEngineVersion = () => {
  const [serverEngineVersion, setServerEngineVersion] = useLocalState<number>(
    'server-engine-version',
    0,
  );

  return [serverEngineVersion, setServerEngineVersion] as const;
};

export default useServerEngineVersion;
