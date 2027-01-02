export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={`size-5 shrink-0 fill-none stroke-current stroke-[1.75] ${className}`}>
      <path d="M3 10h14M11 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const marks = {
  email: <path d="M3.500 5.500h17v13h-17zM4 6l8 7 8-7" />,
  phone: <path d="M5 4h4l1.500 4.500L8 10.300a12 12 0 0 0 5.700 5.700l1.800-2.500L20 15v4a1.500 1.500 0 0 1-1.600 1.500A15.500 15.500 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M16.900 7.100h.010" strokeWidth="2.400" />
    </>
  ),
  facebook: <path d="M16.500 3.500h-2.300A4.200 4.200 0 0 0 10 7.700v2.600H7.300v3.400H10v6.800h3.500v-6.800h2.400l.7-3.400h-3.100V7.900a.9.9 0 0 1 .9-.9h2.100z" />,
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 11v5.500M12 16.500V11M12 13.500a2.250 2.250 0 0 1 4.500 0v3" />
      <path d="M8 7.900h.010" strokeWidth="2.400" />
    </>
  ),
};

export function SocialIcon({ name }: { name: keyof typeof marks }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-[1.6]" strokeLinecap="round" strokeLinejoin="round">
      {marks[name]}
    </svg>
  );
}
