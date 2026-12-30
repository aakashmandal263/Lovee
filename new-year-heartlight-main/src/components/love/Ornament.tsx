export function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.300 2.700 4.500 6.300 4.500c2.100 0 3.700 1.100 5.700 3.400 2-2.300 3.600-3.400 5.700-3.400 3.600 0 5.400 3.800 3.900 7.200C19.500 16.400 12 21 12 21z" />
    </svg>
  );
}

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-16 bg-linear-to-r from-transparent to-gold sm:w-24" />
      <Heart className="h-3 w-3 text-gold" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-gold sm:w-24" />
    </div>
  );
}
