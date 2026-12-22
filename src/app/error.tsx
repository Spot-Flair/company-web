"use client";

import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container" style={{ minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div>
        <p className="mono muted">[ Error ]</p>
        <h1 className="lead">Something went wrong.</h1>
        <button type="button" className="mono btn btn-outline" onClick={() => retry()}>Try again</button>
      </div>
    </section>
  );
}
