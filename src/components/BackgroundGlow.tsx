export default function BackgroundGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="glow-drift absolute -right-[15%] -bottom-[20%] h-[70vh] w-[70vw] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at 85% 90%, rgba(120, 30, 200, 0.20), transparent 55%)",
        }}
      />
      <div
        className="glow-drift-slow absolute top-[15%] -left-[20%] h-[60vh] w-[55vw] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at 10% 60%, rgba(80, 20, 140, 0.10), transparent 50%)",
        }}
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}
