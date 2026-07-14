export type RunningServer = {
  serverId: string;
  processId: number;
  queryPort: number;
};

export type IsRunningServersAction = {
  type: 'set_is_running_servers';
  payload: RunningServer[];
};
