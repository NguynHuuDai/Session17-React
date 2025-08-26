import { useState } from "react";

function Execise02() {
  const [product] = useState({
    id: 1,
    product: `Corona`,
    price: 10000,
    quantity: 1000,
  });

  return (
    <>
      <h1>Thong tin san pham</h1>
      <p>Id: {product.id}</p>
      <p>product: {product.product}</p>
      <p>price: {product.price}</p>
      <p>quantity: {product.quantity}</p>
    </>
  );
}
export default Execise02;
