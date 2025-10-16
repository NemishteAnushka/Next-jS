export default async function ProductsById({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const productId = (await params).productId;
  return <h1>Products by there Id {productId}</h1>;
}
