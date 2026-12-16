/** Slow-drifting blurred color blobs behind everything. Pure CSS, no JS. */
export default function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#08091f_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,#11051a_0%,transparent_50%),linear-gradient(180deg,#030412,var(--space)_50%,#04020a)]" />
      <div className="animate-aurora absolute -top-1/4 left-[-10%] h-[70vh] w-[70vw] rounded-full bg-teal/[0.07] blur-[140px]" />
      <div
        className="animate-aurora absolute top-[10%] right-[-15%] h-[65vh] w-[60vw] rounded-full bg-violet/10 blur-[150px]"
        style={{ animationDelay: "-7s" }}
      />
      <div
        className="animate-aurora absolute bottom-[-20%] left-[20%] h-[60vh] w-[60vw] rounded-full bg-magenta/[0.07] blur-[160px]"
        style={{ animationDelay: "-14s" }}
      />
      {/* faint grid for a "futuristic HUD" feel */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
    </div>
  );
}
