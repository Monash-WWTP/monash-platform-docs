/** Screenshot figure for the step-by-step manual. Click opens the full-size image. */
export function Shot({ src, alt, caption, phone = false }: { src: string; alt: string; caption?: string; phone?: boolean }) {
  const path = src;
  return (
    <figure className={`not-prose my-5 ${phone ? 'max-w-[300px]' : ''}`}>
      <a href={path} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot: ${alt}`}>
        <img src={path} alt={alt} loading="lazy" className="m-0 h-auto w-full rounded-lg border" />
      </a>
      {caption ? <figcaption className="mt-2 text-sm text-fd-muted-foreground">{caption}</figcaption> : null}
    </figure>
  );
}

/** Two or three phone screenshots side by side. */
export function PhoneRow({ children }: { children: React.ReactNode }) {
  return <div className="not-prose grid grid-cols-2 gap-4 sm:grid-cols-3 [&_figure]:max-w-none">{children}</div>;
}
