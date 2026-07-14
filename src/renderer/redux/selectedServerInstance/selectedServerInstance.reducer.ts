import { SelectedServerInstanceAction } from './selectedServerInstance.types';
import { AnyAction } from 'redux';

export const selectedServerInstance = (
  prevSate: string = '',
  action: AnyAction,
) => {
  let newState = prevSate;
  if (action.type === 'set_selected_server_instance') {
    newState = action.payload;
    return newState;
  }
  return prevSate;
};
