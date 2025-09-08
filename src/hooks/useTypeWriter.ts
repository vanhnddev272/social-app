// useTypewriter.ts
import { useEffect, useState } from "react";

type Opt = { type?: number; del?: number; pause?: number };
export function useTypewriter(words: string[], opt: Opt = {}) {
  const { type = 60, del = 30, pause = 1500 } = opt;
  const [i, setI] = useState(0);
  const [len, setLen] = useState(0);
  const [phase, setP] = useState<"type" | "pause" | "del">("type");
  const w = words[i % words.length];

  useEffect(() => {
    const t = setTimeout(
      () => {
        if (phase === "type") {
          if (len < w.length) setLen(len + 1);
          else setP("pause");
        } else if (phase === "pause") {
          setP("del");
        } else {
          if (len > 0) setLen(len - 1);
          else {
            setI((i + 1) % words.length);
            setP("type");
          }
        }
      },
      phase === "type" ? type : phase === "pause" ? pause : del
    );
    return () => clearTimeout(t);
  }, [phase, len, w.length, type, del, pause, i, words.length]);

  return [w.slice(0, len), phase] as const;
}
