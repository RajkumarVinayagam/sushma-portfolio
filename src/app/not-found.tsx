import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-x flex flex-1 flex-col items-start justify-center py-40">
      <p className="eyebrow-clay">404</p>
      <h1 className="display mt-6 text-[clamp(3rem,9vw,8rem)]">
        This page <span className="italic text-clay">is not here.</span>
      </h1>
      <Link href="/" className="btn-dark mt-10">
        Back to the portfolio
      </Link>
    </main>
  );
}
