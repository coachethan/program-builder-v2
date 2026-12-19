import Link from "next/link";

// The EGOHLIFT logo (with the COACHING line) plus a small "Program Builder" label. Used in the
// top-left of every page of the builder. The logo files live in public/images.
export default function BrandLogo({ showLabel = true }: { showLabel?: boolean }) {
  return (
    <Link href="/landing" className="flex items-center gap-3" aria-label="EGOHLIFT COACHING - Program Builder">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/egohlift-logo-compact.svg" alt="EGOHLIFT COACHING" className="h-10 w-auto" />
      {showLabel && <span className="sr-only">Program Builder</span>}
    </Link>
  );
}
