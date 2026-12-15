"use client";

import ErrorPage from "./error";

interface GlobalErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function GlobalError(props: Readonly<GlobalErrorProps>) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, background: "#ffffff" }}>
        <ErrorPage {...props} />
      </body>
    </html>
  );
}
