"use client";

import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { pad2 } from "@/lib/format";
import "@/features/blog/components/Pagination.css";

export default function Pagination({ page, pages, onPage }: { page: number; pages: number; onPage: (p: number) => void }) {
  if (pages < 2) return null;
  return (
    <nav className="pg mono" aria-label="Pagination">
      <button type="button" disabled={page === 0} onClick={() => onPage(page - 1)}>
        <ArrowLeft /> Prev
      </button>
      <span>
        {Array.from({ length: pages }, (_, i) => (
          <button key={i} type="button" aria-current={i === page ? "page" : undefined} onClick={() => onPage(i)}>
            {pad2(i + 1)}
          </button>
        ))}
      </span>
      <button type="button" disabled={page === pages - 1} onClick={() => onPage(page + 1)}>
        Next <ArrowRight />
      </button>
    </nav>
  );
}
