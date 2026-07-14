import { useEffect, useState } from 'react';
import Channels from '../../../../main/ipcs/channels';
import useIsRunningServers from '../../../redux/isRunningServers/useIsRunningServers';
import normalizeOnlinePlayers, {
  OnlinePlayer,
  RawOnlinePlayer,
} from './normalizeOnlinePlayers';

const useServerOnlinePlayers = (serverId: string) => {
  const { includeRunningServers } = useIsRunningServers();

  const [players, setPlayers] = useState<OnlinePlayer[]>([]);

  useEffect(() => {
    const i = setInterval(() => {
      window.electron.ipcRenderer
        .invoke(Channels.sendRestAPI, serverId, '/players')
        .then((data: { players?: RawOnlinePlayer[] }) => {
          setPlayers(normalizeOnlinePlayers(data?.players));
        })
        .catch((error) => {});
    }, 1000);
    return () => {
      clearInterval(i);
    };
  }, [serverId]);

  return players;
};

export default useServerOnlinePlayers;
