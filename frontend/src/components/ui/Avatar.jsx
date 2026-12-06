const avatarSizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
};

function Avatar({ initials = "AK", size = "md", className = "" }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-indigo-100 font-semibold text-primary ${avatarSizes[size] || avatarSizes.md} ${className}`}
    >
      {initials}
    </span>
  );
}

export default Avatar;
