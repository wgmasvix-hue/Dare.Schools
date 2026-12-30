"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Resource } from "./catalogue";

// Small lists kept only on this device, so learners do not need an account.
const EMPTY = "[]";
const listeners = new Set<() => void>();

function read(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}
function parse<T>(raw: string): T[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function useDeviceList<T>(key: string): [T[], (change: (items: T[]) => T[]) => void] {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => EMPTY);
  const update = useCallback((change: (items: T[]) => T[]) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(change(parse<T>(read(key)))));
    } catch {
      window.alert("This device is not letting us save. Check your storage space or leave private browsing.");
    }
    listeners.forEach((listener) => listener());
  }, [key]);
  return [parse<T>(raw), update];
}

export function useSavedBooks() {
  const [books, update] = useDeviceList<Resource>("dare-schools:bookshelf");
  return {
    books,
    isSaved: (id: string) => books.some((book) => book.id === id),
    toggle: (book: Resource) => update((items) => items.some((item) => item.id === book.id) ? items.filter((item) => item.id !== book.id) : [book, ...items]),
  };
}

export function useRevisedTopics() {
  const [topics, update] = useDeviceList<string>("dare-schools:revised-topics");
  return {
    topics,
    toggle: (id: string) => update((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]),
  };
}
