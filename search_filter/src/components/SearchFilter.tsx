import { useEffect, useState } from "react";
import useFetchAPI from "../hooks/useFetch";

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating: number;
};

type ProductResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

const SearchFilter = () => {
  const [searchInput, setSearchInput] = useState("");
  const [rating, setRating] = useState("");


  const url = `https://dummyjson.com/products/search?q=${searchInput}`;

  const { data, loading, error } = useFetchAPI<ProductResponse>({ url });

  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
    
  };
  const handleRating = (e: React.MouseEvent<HTMLButtonElement>) => {
    setRating(e.currentTarget.value);

  };

     const displayedProducts = data?.products.filter(
  (prod) => !rating || prod.rating >= Number(rating)
) ?? [];

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search Product...."
          value={searchInput}
          onChange={handleSearchInput}
        />
        <button value="4" onClick={handleRating}>
          4+
        </button>
        <button value="2" onClick={handleRating}>
          2
        </button>
      </div>

      {loading && <span>Loading Products....</span>}
      <div>
        {displayedProducts.map((prod) => (
          <div key={prod.id}>
            <img src={prod.thumbnail} alt={prod.title} />
            <li>{prod.title}</li>
          </div>
        ))}
        {!loading && data?.products.length === 0 && (
          <div>No Products Available</div>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;
