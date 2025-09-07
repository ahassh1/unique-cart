import React, { useEffect, useState } from "react";
import SingleProduct from "../SingleProduct/SingleProduct";

// product item done
const Products = ({ handleAddToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/blogs.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <div className="m-6">
      {products.map((p) => (
        <SingleProduct
          product={p}
          handleAddToCart={handleAddToCart}
          key={p.id}
        />
      ))}
    </div>
  );
};

export default Products;
