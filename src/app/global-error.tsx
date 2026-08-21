"use client";

import { useEffect } from "react";

interface GlobalErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function GlobalError({
  error,
  reset,
}: Readonly<GlobalErrorProps>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#ffffff",
          color: "#111827",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "560px",
              textAlign: "center",
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: "56px",
                height: "56px",
                margin: "0 auto 24px",
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#0f4c81",
                color: "#ffffff",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              W
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "32px",
                lineHeight: 1.2,
              }}
            >
              Something went wrong
            </h1>

            <p
              style={{
                margin: "16px 0 0",
                color: "#4b5563",
                fontSize: "17px",
                lineHeight: 1.7,
              }}
            >
              The application encountered an unexpected error.
            </p>

            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "44px",
                marginTop: "28px",
                padding: "10px 22px",
                border: 0,
                borderRadius: "10px",
                background: "#0f4c81",
                color: "#ffffff",
                fontSize: "16px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}