export default function Loading() {
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] pointer-events-none"
      aria-busy="true"
      aria-label="Memuat konten..."
    >
      <div className="h-[2px] w-full bg-transparent overflow-hidden">
        <div className="h-full bg-(--accent) animate-pulse w-full" />
      </div>
    </div>
  );
}
