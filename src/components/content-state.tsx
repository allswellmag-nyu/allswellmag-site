// Placeholder cards while Sanity content loads, and a message if there's nothing to show.
// `frame` is the image's aspect class, matching the cards that replace them.
export function CardSkeletons({
  count = 3,
  frame = "aspect-[4/5]",
}: {
  count?: number;
  frame?: string;
}) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} aria-hidden="true">
      <div className={`${frame} w-full animate-pulse bg-muted`} />
      <div className="mt-5 h-6 w-3/4 animate-pulse bg-muted" />
      <div className="mt-3 h-4 w-1/3 animate-pulse bg-muted" />
    </div>
  ));
}

export function EmptyNote({ children }: { children: string }) {
  return <p className="col-span-full py-10 text-center text-lg italic">{children}</p>;
}
