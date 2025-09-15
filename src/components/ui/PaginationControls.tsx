// src/components/ui/PaginationControls.tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  totalPages: number;
  basePath: string;
}

export default function PaginationControls({
  totalPages,
  basePath,
}: PaginationProps) {
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(pageNumber));
    return `${basePath}?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-12">
      <Button asChild variant="outline" size="icon" disabled={currentPage <= 1}>
        <Link
          href={createPageURL(currentPage - 1)}
          aria-disabled={currentPage <= 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Link>
      </Button>

      <div className="flex items-center space-x-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Button
            key={page}
            asChild
            variant={currentPage === page ? "default" : "outline"}
            size="icon"
          >
            <Link href={createPageURL(page)}>{page}</Link>
          </Button>
        ))}
      </div>

      <Button
        asChild
        variant="outline"
        size="icon"
        disabled={currentPage >= totalPages}
      >
        <Link
          href={createPageURL(currentPage + 1)}
          aria-disabled={currentPage >= totalPages}
        >
          <ChevronRight className="h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
