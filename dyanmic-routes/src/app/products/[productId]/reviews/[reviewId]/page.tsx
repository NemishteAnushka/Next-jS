import { notFound } from "next/navigation";
export default async function ReviewsById({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const { productId, reviewId } = await params;
  if (parseInt(reviewId) > 1000) {
    return notFound();
  }
  return (
    <h1>
      Review by for Product {productId} and Review is {reviewId}
    </h1>
  );
}
