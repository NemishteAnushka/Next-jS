export default async function ReviewList({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const productId = (await params).productId;
  return (
    <>
      <h1>Review Lists for Product {productId}</h1>
      <ul>
        <li>Review list 1</li>
        <li>Review list 2</li>
        <li>Review list 3</li>
        <li>Review list 4</li>
      </ul>
    </>
  );
}
