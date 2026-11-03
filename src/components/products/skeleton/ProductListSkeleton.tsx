import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Skeleton } from "@/components/ui/skeleton";

function ProductCardSkeleton() {
  return (
    <Card className="h-full overflow-hidden p-0">
      <CardHeader className="relative block p-0">
        <AspectRatio ratio={1.268115942}>
          <Skeleton className="size-full rounded-none" />
        </AspectRatio>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pb-6">
        {/* title */}
        <Skeleton className="h-6 w-3/4" />
        {/* description */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        {/* price */}
        <Skeleton className="mt-2 h-6 w-24" />
      </CardContent>
    </Card>
  );
}

export default function ProductListSkeleton() {
  return (
    <>
      <section className="container mx-auto grid grid-cols-1 gap-8 p-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </section>

      {/* pagination */}
      <div className="mx-auto mb-12 flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-md">
        <Skeleton className="h-8 w-24" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-9" />
        ))}
        <Skeleton className="h-8 w-16" />
      </div>
    </>
  );
}
