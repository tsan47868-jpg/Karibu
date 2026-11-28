"use client";

import { useSyncExternalStore } from "react";

type RevisionStore = {
  revision: number;
  listeners: Set<() => void>;
  handleChange: () => void;
};

const stores = new Map<string, RevisionStore>();

function getStore(eventName: string): RevisionStore {
  let store = stores.get(eventName);
  if (!store) {
    store = {
      revision: 0,
      listeners: new Set(),
      handleChange: () => {
        if (!store) return;
        store.revision += 1;
        store.listeners.forEach((listener) => listener());
      },
    };
    stores.set(eventName, store);
  }
  return store;
}

function subscribe(eventName: string, listener: () => void) {
  if (typeof window === "undefined") return () => {};
  const store = getStore(eventName);
  const firstListener = store.listeners.size === 0;
  store.listeners.add(listener);
  if (firstListener) {
    window.addEventListener(eventName, store.handleChange);
    window.addEventListener("storage", store.handleChange);
  }
  return () => {
    store.listeners.delete(listener);
    if (store.listeners.size === 0) {
      window.removeEventListener(eventName, store.handleChange);
      window.removeEventListener("storage", store.handleChange);
    }
  };
}

export default function useLocalStorageRevision(eventName: string): number {
  return useSyncExternalStore(
    (listener) => subscribe(eventName, listener),
    () => getStore(eventName).revision,
    () => -1,
  );
}
