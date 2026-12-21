import { useCallback, useEffect, useRef, useState } from "react";

export default function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    const storedValue = window.localStorage.getItem(key);
    return storedValue === null ? initialValue : JSON.parse(storedValue);
  });
  const valueRef = useRef(value);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    const eventName = `planora-storage:${key}`;
    const syncValue = (nextValue) => {
      valueRef.current = nextValue;
      setValue(nextValue);
    };
    const handleCustomChange = (event) => syncValue(event.detail);
    const handleStorageChange = (event) => {
      if (event.key === key && event.newValue !== null) {
        syncValue(JSON.parse(event.newValue));
      }
    };

    window.addEventListener(eventName, handleCustomChange);
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener(eventName, handleCustomChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [key]);

  const updateValue = useCallback(
    (nextValueOrUpdater) => {
      const nextValue =
        typeof nextValueOrUpdater === "function"
          ? nextValueOrUpdater(valueRef.current)
          : nextValueOrUpdater;
      valueRef.current = nextValue;
      window.localStorage.setItem(key, JSON.stringify(nextValue));
      window.dispatchEvent(
        new CustomEvent(`planora-storage:${key}`, { detail: nextValue }),
      );
      setValue(nextValue);
    },
    [key],
  );

  return [value, updateValue];
}
