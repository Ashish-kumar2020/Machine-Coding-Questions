
import { useState } from "react";
import useFetchAPI from "../hooks/useFetch";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
};

type ProductResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

const Pagination = () => {
  const [currPage, setCurrPage] = useState(1);

  const limit = 10;
  const offSet = (currPage - 1) * limit;

  const url = `https://dummyjson.com/products?limit=${limit}&skip=${offSet}`;

  const { data, loading, error } = useFetchAPI<ProductResponse>({ url });

  const totalPages = Math.ceil((data?.total ?? 0) / limit);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {data?.products.map((ele) => (
        <li key={ele.id}>{ele.title}</li>
      ))}

      {Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index + 1}
          onClick={() => setCurrPage(index + 1)}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
