import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-x flex flex-1 flex-col items-start justify-center py-40">
      <p className="eyebrow-clay">404</p>
      <h1 className="headline mt-5 text-[clamp(2.6rem,8vw,7rem)]">
        This page <em className="serif text-clay">is not here.</em>
      </h1>
      <Link href="/" className="btn-dark mt-10">
        Back to the portfolio
        <span className="btn-dot turn">
          <ArrowUpRight size={15} aria-hidden />
        </span>
      </Link>
    </main>
  );
}
