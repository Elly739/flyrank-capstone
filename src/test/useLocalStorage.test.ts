import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useLocalStorage } from "../hooks/useLocalStorage";

describe("useLocalStorage", () => {
  const key = "test-key";

  beforeEach(() => {
    window.localStorage.clear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns initial value when storage is empty", () => {
    const { result } = renderHook(() => useLocalStorage(key, []));
    expect(result.current[0]).toEqual([]);
  });

  it("returns stored value when present", () => {
    window.localStorage.setItem(key, JSON.stringify(["a", "b"]));
    const { result } = renderHook(() => useLocalStorage(key, []));
    expect(result.current[0]).toEqual(["a", "b"]);
  });

  it("updates state and writes to localStorage", async () => {
    const { result } = renderHook(() => useLocalStorage<string[]>(key, []));

    await act(async () => {
      result.current[1](["x"]);
    });

    expect(result.current[0]).toEqual(["x"]);

    await act(async () => {
      vi.advanceTimersByTime(350);
    });

    expect(JSON.parse(window.localStorage.getItem(key) ?? "[]")).toEqual(["x"]);
  });

  it("supports functional updates", async () => {
    window.localStorage.setItem(key, JSON.stringify([1, 2]));
    const { result } = renderHook(() => useLocalStorage<number[]>(key, []));

    await act(async () => {
      result.current[1]((prev) => [...prev, 3]);
    });

    expect(result.current[0]).toEqual([1, 2, 3]);
  });
});
