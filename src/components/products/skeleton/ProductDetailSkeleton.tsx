import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export function ProductDetailSectionSkeleton() {
  return (
    <section className="py-16">
      <div className="container grid gap-10 md:grid-cols-2">
        {/* image gallery */}
        <div className="space-y-4">
          <Skeleton className="aspect-square w-full rounded-lg" />
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="aspect-square w-full rounded-lg" />
            ))}
          </div>
        </div>

        {/* info */}
        <div className="space-y-6">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-7 w-32" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="flex gap-4 pt-4">
            <Skeleton className="h-11 w-40" />
            <Skeleton className="h-11 w-11" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function RelatedProductsSkeleton() {
  return (
    <section className="py-16">
      <div className="container">
        <Skeleton className="mb-6 h-8 w-48" />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="h-full overflow-hidden p-0">
              <CardHeader className="relative block p-0">
                <AspectRatio ratio={1.268}>
                  <Skeleton className="size-full rounded-none" />
                </AspectRatio>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 pb-6">
                <Skeleton className="h-6 w-3/4" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
                <Skeleton className="h-6 w-24" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ProductDetailSkeleton() {
  return (
    <>
      <ProductDetailSectionSkeleton />
      <RelatedProductsSkeleton />
    </>
  );
}
