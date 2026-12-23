import { useCartStore } from "../store/cartStore";

type PROPS_TYPES = {
  data: CARTITEM_PROP;
};

type CARTITEM_PROP = {
  id: number;
  title: string;
  thumbnail: string;
  availabilityStatus: number;
  brand: string;
  stock: number;
  price: number;
  rating: number;
};

const CartItem = ({ data }: PROPS_TYPES) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const updateToCart = useCartStore((state) => state.updateQuantity);

  const handleAddToCart = () => {
    addToCart({
      id: data.id,
      title: data.title,
      thumbnail: data.thumbnail,
      price: data.price,
    });
  };
  const updateProductQuantity = () => {
    updateToCart(data.id, "increment");
  };

  const decrementProductQuantity = () => {
    updateToCart(data.id, "decrement")
  }

  return (
    <div className="flex gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-lg bg-gray-100 p-3">
        <img
          src={data.thumbnail}
          alt={data.title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {data.brand}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-gray-900">
                {data.title}
              </h3>
            </div>
            <span className="text-xl font-bold text-gray-900">
              ${data.price}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-yellow-500">★ {data.rating}</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-500">Stock: {data.stock}</span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              {data.availabilityStatus}
            </span>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={decrementProductQuantity} className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-gray-100">
              -
            </button>
            <span className="text-sm font-medium">1</span>
            <button
              onClick={updateProductQuantity}
              className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-gray-100"
            >
              +
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="text-sm font-medium text-red-500 hover:text-red-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
