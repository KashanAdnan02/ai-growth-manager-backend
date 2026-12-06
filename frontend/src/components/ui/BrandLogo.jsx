function BrandLogo({ theme = "light", showText = true, size = "md" }) {
  const boxSize = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  const textColor = theme === "dark" ? "text-white" : "text-slate-900";

  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={`inline-flex ${boxSize} shrink-0 items-center justify-center rounded-lg bg-[#2563eb] text-white shadow-xs`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 17l5.5-5.5 4 4L20 9" />
          <path d="M15 9h5v5" />
        </svg>
      </span>
      {showText && (
        <span className={`text-[15px] font-bold tracking-tight ${textColor}`}>
          AI Growth Manager
        </span>
      )}
    </div>
  );
}

export default BrandLogo;
