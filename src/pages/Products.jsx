import React from "react";
// import { useDispatch, useSelector } from "react-redux";
import useProducts from "../hooks/useProducts";

const Products = () => {
  // const dispatch = useDispatch();
  const { data, isLoading, error } = useProducts();
  // const { loading, products, error } = useSelector((state) => state.products);

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error...</h1>;
  }
  return (
    <div>
      <ul>
        {data.products.map((product) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default Products;
