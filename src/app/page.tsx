export default function Home() {
  const guidePath = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/guide.html`;

  return (
    <main className="guide-shell">
      <iframe
        className="guide-frame"
        src={guidePath}
        title="Нарди: довідник гравця"
      />
    </main>
  );
}
