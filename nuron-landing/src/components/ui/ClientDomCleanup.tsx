"use client";

import { useEffect } from "react";

export default function ClientDomCleanup() {
  useEffect(() => {
    try {
      // Remove known injected attributes that cause hydration mismatches
      document.body.removeAttribute("cz-shortcut-listen");
    } catch (e) {
      // ignore
    }
  }, []);

  return null;
}
