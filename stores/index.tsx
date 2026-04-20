import React, { createContext, useContext } from 'react';
import { AuthStore } from './AuthStore';
import { FeedStore } from './FeedStore';

export class RootStore {
  readonly auth = new AuthStore();
  readonly feed = new FeedStore();
}

const rootStore = new RootStore();

const StoreContext = createContext<RootStore>(rootStore);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  return <StoreContext.Provider value={rootStore}>{children}</StoreContext.Provider>;
}

export function useStores(): RootStore {
  return useContext(StoreContext);
}

export function useAuthStore() {
  return useStores().auth;
}

export function useFeedStore() {
  return useStores().feed;
}
