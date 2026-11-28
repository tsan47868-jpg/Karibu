"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  getFollowingSnapshot,
  subscribeToFollowing,
} from "@/lib/data";

function parseFollowing(snapshot: string): string[] {
  try {
    const parsed: unknown = JSON.parse(snapshot);
    return Array.isArray(parsed) &&
      parsed.every((id) => typeof id === "string")
      ? parsed
      : [];
  } catch {
    return [];
  }
}

export default function useFollowing(): string[] {
  const snapshot = useSyncExternalStore(
    subscribeToFollowing,
    getFollowingSnapshot,
    () => "[]",
  );
  return useMemo(() => parseFollowing(snapshot), [snapshot]);
}
