"use client";

import { useEffect, useState } from "react";

type isFontReadyProps = {
  onReady?: () => void;
};

export default function useIsFontReady({ onReady }: isFontReadyProps = {}) {
  const [isFontReady, setIsFontReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    document.fonts.ready.then(() => {
      if (mounted) {
        setIsFontReady(true);
        onReady?.();
      }
    });

    return () => {
      mounted = false;
    };
  }, [onReady]);

  return isFontReady;
}
