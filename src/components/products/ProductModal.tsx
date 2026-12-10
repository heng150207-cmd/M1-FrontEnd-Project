"use client";

import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function ProductModal({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  return (
    <Dialog open onOpenChange={(open) => !open && router.back()}>
      <DialogContent className="max-h-[92vh] w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-3xl border-0 bg-white p-0 shadow-2xl sm:max-w-4xl">
        <DialogTitle className="sr-only">Product details</DialogTitle>
        <DialogDescription className="sr-only">
          Details for the selected product
        </DialogDescription>
        <div className="max-h-[92vh] overflow-y-auto">{children}</div>
      </DialogContent>
    </Dialog>
  );
}
