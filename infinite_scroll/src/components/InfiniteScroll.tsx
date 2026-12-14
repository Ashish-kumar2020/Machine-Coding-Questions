import { useEffect, useRef, useState } from "react";
import useFetch from "../hooks/useFetch";

type Products = {
  id: number;
  title: string;
  thumbnail: string;
};

type ProductApiResponse = {
  limit: number;
  skip: number;
  total: number;
  products: Products[];
};

const InfiniteScroll = () => {
  const limit = 10;

  const [skip, setSkip] = useState(0);
  const [products, setProducts] = useState<Products[]>([]);
  const url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
  const { data, loading, error } = useFetch<ProductApiResponse>({ url });
  const isFetching = useRef<boolean>(false);

  const handleScroll = () => {
    const target = document.documentElement;

    if (target.scrollHeight - target.scrollTop <= target.clientHeight + 20 && products.length < data?.total && !isFetching.current) {
      console.log("Reached at end");
      isFetching.current = true;
      setSkip((prev) => prev + limit)

    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [products,data]);

  useEffect(() => {
    if (data?.products) {
     setProducts((prev) => [...prev, ...data.products]);
     isFetching.current = false;
  }
  },[data?.products]);

  
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      {products.map((ele: Products) => (
        <div key={ele.id}>
          <img src={ele.thumbnail} alt={ele.title} />
          <span>{ele.title}</span>
        </div>
      ))}
      {loading && <div>Loading...</div>}
    </div>
  );
};

export default InfiniteScroll;
