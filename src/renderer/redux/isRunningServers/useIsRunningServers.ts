import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import { isRunningServersAction } from './isRunningServers.action';
import _ from 'lodash';
import { RunningServer } from './isRunningServers.types';
import { useCallback } from 'react';

const useIsRunningServers = () => {
  const dispatch = useDispatch();

  const isRunningServers = useSelector<RootState, RunningServer[]>(
    (state) => state.isRunningServers ?? [],
  );

  const addIsRunningServers = useCallback(
    (serverId: string, processId: number, queryPort: number) => {
      dispatch(
        isRunningServersAction(
          _.unionBy(
            isRunningServers,
            [{ serverId, processId, queryPort }],
            'serverId',
          ),
        ),
      );
    },
    [dispatch, isRunningServers],
  );

  const setIsRunningServers = useCallback(
    (servers: RunningServer[]) => {
      dispatch(isRunningServersAction(servers));
    },
    [dispatch],
  );

  const removeIsRunningServers = useCallback(
    (serverId: string) => {
      dispatch(
        isRunningServersAction(
          isRunningServers.filter((s) => s.serverId !== serverId),
        ),
      );
    },
    [dispatch, isRunningServers],
  );

  const includeRunningServers = useCallback(
    (serverId: string) =>
      isRunningServers.some((server) => server.serverId === serverId),
    [isRunningServers],
  );

  return {
    isRunningServers,
    isRunningServerIds: isRunningServers.map((server) => server.serverId),
    isRunningServerProcessIds: isRunningServers.map(
      (server) => server.processId,
    ),
    addIsRunningServers,
    setIsRunningServers,
    removeIsRunningServers,
    includeRunningServers,
  };
};

export default useIsRunningServers;
