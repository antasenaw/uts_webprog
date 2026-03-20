export default function PageLoader() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="rounded-lg bg-muted h-24 animate-pulse" />
      ))}
    </div>
  );
}
