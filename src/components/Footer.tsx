import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="section-shell flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {portfolio.name}. Built with care.
        </p>
        <Link className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white" href="#home">
          Back to top <ArrowUp size={15} />
        </Link>
      </div>
    </footer>
  );
}
