export function Atmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* deep base wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, color-mix(in oklab, var(--signal) 9%, transparent), transparent 60%), radial-gradient(80% 60% at 10% 100%, color-mix(in oklab, var(--allowed) 6%, transparent), transparent 70%)",
        }}
      />
      {/* slow moving light field */}
      <div
        className="animate-ledger-drift absolute -top-1/3 left-1/2 h-[80vh] w-[80vw] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--signal) 10%, transparent), transparent 65%)",
        }}
      />
      {/* perspective grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[55vh] opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--grid) 55%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--grid) 55%, transparent) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          transform: "perspective(600px) rotateX(70deg)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, black, transparent 75%)",
          animation: "ledger-grid-scroll 12s linear infinite",
        }}
      />
      {/* flat ambient grid */}
      <div
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
          maskImage:
            "radial-gradient(80% 60% at 50% 30%, black, transparent 85%)",
        }}
      />
      {/* scan lines */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 60%, transparent) 0px, color-mix(in oklab, var(--foreground) 60%, transparent) 1px, transparent 1px, transparent 4px)",
        }}
      />
      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        }}
      />
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(100% 80% at 50% 40%, transparent 40%, oklch(0.08 0.01 250 / 0.85) 100%)",
        }}
      />
    </div>
  );
}
