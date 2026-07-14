import {
  IsRunningServersAction,
  RunningServer,
} from './isRunningServers.types';

export const isRunningServersAction = (
  data: RunningServer[],
): IsRunningServersAction => {
  return {
    type: 'set_is_running_servers',
    payload: data,
  };
};
