"use client";
import { useEffect, useState } from "react";
import { api } from "./api";

export function useApi(path) {
  const [state, setState] = useState({});
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let ignore = false;
    api(path)
      .then((data) => !ignore && setState({ data }))
      .catch((err) => !ignore && setState({ error: err.message }));
    return () => {
      ignore = true;
    };
  }, [path, tick]);

  return { ...state, reload: () => setTick((t) => t + 1) };
}
