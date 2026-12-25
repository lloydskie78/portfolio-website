'use client';

export default function AnalyticsError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="an-page">
      <h1>Something went wrong.</h1>
      <p><button type="button" onClick={reset}>Try again</button></p>
    </main>
  );
}
