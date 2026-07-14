import { RunningServer } from './isRunningServers.types';
import { AnyAction } from 'redux';

export const isRunningServers = (
  prevSate: RunningServer[] | undefined,
  action: AnyAction,
) => {
  const currentState = prevSate ?? [];
  let newState = currentState;
  if (action.type === 'set_is_running_servers') {
    newState = action.payload;
    return newState;
  }
  return currentState;
};
