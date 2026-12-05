export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`text-[1.15rem] font-semibold tracking-tight ${className}`}>
      icepath<span className="text-ice">.</span>
    </span>
  );
}
