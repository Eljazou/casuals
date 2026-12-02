import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="label text-leather">404</p>
      <h1 className="stencil mt-3 font-display text-7xl uppercase md:text-9xl">Offside.</h1>
      <p className="mt-4 text-bone/70">That page isn&apos;t on the team sheet.</p>
      <Link href="/" className="label mt-10 border border-bone px-8 py-4 hover:bg-bone hover:text-ink">
        Back to the ground
      </Link>
    </div>
  );
}
