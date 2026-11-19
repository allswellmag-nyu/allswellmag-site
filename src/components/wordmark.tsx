// The All's Well logo (public/logo.svg), traced from the club's Bauer Bodoni Italic wordmark.
// Sized in em, so it stands in for the words at the font size of whatever it sits in, resting on
// the baseline like text.
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <img
      src="/logo.svg"
      alt="All's Well"
      width={691}
      height={171}
      className={`inline-block h-[0.86em] w-auto max-w-none align-baseline ${className}`}
    />
  );
}
