/** The Tripillar wordmark, redrawn as vector from the site's logo.png. */
export function Logo({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const first = onDark ? "#f6a63f" : "#ec7a28";
  const second = onDark ? "#ffffff" : "#1c0d11";
  const arrow = onDark ? "#ef5a3c" : "#c42d1b";
  return (
    <svg viewBox="0 0 768 144" role="img" aria-label="Tripillar" className={className} fill="none" strokeWidth="15">
      <path
        stroke={first}
        d="M0 22.5h87M43.5 22.5V120M111.5 120V22.5H160a27 27 0 0 1 0 54h-48.500M154 76.500 187 120M223.500 15v105M264.500 120V22.500H308a29 29 0 0 1 0 58h-43.500"
      />
      <path fill={arrow} d="m368 0 23 39h-15v51l15 15v39l-23-22-23 22v-39l15-15V39h-15z" />
      <path
        stroke={second}
        d="M410.500 15v97.500H470M495.500 15v97.500H555M684.500 120V22.500H733a27 27 0 0 1 0 54h-48.500M727 76.500 760 120"
      />
      <path fill={second} fillRule="evenodd" d="M560 120 602 15h18l42 105h-16.500l-11.500-30h-46l-11.500 30zM593.500 76.500h35L611 30z" />
    </svg>
  );
}
