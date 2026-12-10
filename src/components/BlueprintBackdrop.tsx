export default function BlueprintBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-blueprint-grid overflow-hidden"
    >
      <svg
        className="w-full h-full opacity-[0.07]"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="720" cy="380" r="340" stroke="white" strokeWidth="1" />
        <circle cx="720" cy="380" r="540" stroke="white" strokeWidth="0.75" strokeDasharray="6 8" />
        <line x1="0" y1="0" x2="1440" y2="900" stroke="white" strokeWidth="0.75" />
        <line x1="1440" y1="0" x2="0" y2="900" stroke="white" strokeWidth="0.75" />
        <line x1="720" y1="0" x2="720" y2="900" stroke="white" strokeWidth="0.5" />
        <line x1="0" y1="380" x2="1440" y2="380" stroke="white" strokeWidth="0.5" />
      </svg>
    </div>
  );
}
