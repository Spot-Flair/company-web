"use client";

import "@/styles/globals.css";
import { rootCss } from "@/theme/colors";

/** Shown if the root layout itself fails, so it renders its own document. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body>
        <title>Something went wrong</title>
        <style dangerouslySetInnerHTML={{ __html: rootCss }} />
        <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", textAlign: "center" }}>
          <div>
            <h1 className="lead">Something went wrong.</h1>
            <button type="button" className="mono btn btn-outline" onClick={() => retry()}>Try again</button>
          </div>
        </main>
      </body>
    </html>
  );
}
