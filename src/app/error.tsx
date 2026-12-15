"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

const buttonStyle = {
  minHeight: "44px",
  marginTop: "24px",
  padding: "10px 22px",
  border: 0,
  borderRadius: "10px",
  background: "#0f4c81",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: 600,
  cursor: "pointer",
} as const;

// Shown outside the localised layout, so it carries both languages and its own styles.
export default function ErrorPage({ error, reset }: Readonly<ErrorPageProps>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      style={{
        maxWidth: "560px",
        margin: "0 auto",
        padding: "96px 24px",
        color: "#111827",
        fontFamily: "Arial, Helvetica, sans-serif",
        lineHeight: 1.7,
      }}
    >
      <section lang="ar" dir="rtl">
        <h1 style={{ margin: 0, fontSize: "30px" }}>تعذّر فتح الصفحة</h1>
        <p>حدث خطأ غير متوقع. حاول مرة أخرى بعد لحظات.</p>
        <button type="button" onClick={reset} style={buttonStyle}>
          حاول مرة أخرى
        </button>
      </section>
      <section lang="en" dir="ltr" style={{ marginTop: "56px" }}>
        <h2 style={{ margin: 0, fontSize: "24px" }}>This page could not open</h2>
        <p>Something unexpected went wrong. Please try again in a moment.</p>
        <button type="button" onClick={reset} style={buttonStyle}>
          Try again
        </button>
      </section>
    </main>
  );
}
