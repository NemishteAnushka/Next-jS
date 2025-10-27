import Link from "next/link";

export default function Products() {
  return (
    <>
      <h1>Product list</h1>
      <ul>
        <Link href="/products/1">Product list 1</Link>
        <Link href="/products/1">Product list 2</Link>
        <Link href="/products/1" replace>Product list 3</Link>
      </ul>
    </>
  );
}
