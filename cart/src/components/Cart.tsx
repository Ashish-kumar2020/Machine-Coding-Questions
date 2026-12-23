import useFetch from "../hooks/useFetch";
import CartItem from "./CartItem";

type Products = {
  id: number;
  title: string;
  thumbnail: string;
  availabilityStatus: number;
  brand: string;

  stock: number;
  price: number;
  rating: number;
};

type ProductApiResponse = {
  limit: number;
  skip: number;
  total: number;
  products: Products[];
};

const Cart = () => {
  const url = "https://dummyjson.com/products";
  const { data, loading, error } = useFetch<ProductApiResponse>({ url });

  const products = data?.products ?? [];

  if (loading) {
    return <h3>Loading Products....</h3>;
  }

  if (error) {
    return <span>{error}</span>;
  }

  return (
    <div>
      <div>
        {products.map((data) => (
          <CartItem key={data.id} data={data} />
        ))}
      </div>
    </div>
  );
};

export default Cart;
