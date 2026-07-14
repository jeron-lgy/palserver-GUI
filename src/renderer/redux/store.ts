// redux
import { combineReducers, createStore } from 'redux';
import { PersistConfig, persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { selectedServerInstance } from './selectedServerInstance/selectedServerInstance.reducer';
import { isRunningServers } from './isRunningServers/isRunningServers.reducer';

// reducers
const reducer = combineReducers({
  selectedServerInstance,
  isRunningServers,
});

export type RootState = ReturnType<typeof reducer>;

const persistConfig: PersistConfig<RootState> = {
  key: 'root',
  storage,
  whitelist: [''],
};

const persistedReducer = persistReducer<RootState>(persistConfig, reducer);

const store = createStore(persistedReducer);

const persistor = persistStore(store);

export { store, persistor };
