
import { useCartStore } from "../store/cartStore";

const ADDTOCART = () => {
  const cartItems = useCartStore((state) => state.cartItems);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 10 : 0;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
        <div className="text-7xl">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900">
          Your cart is empty
        </h2>
        <p className="text-gray-500">
          Looks like you haven't added anything yet.
        </p>
        <button className="rounded-lg bg-black px-6 py-3 text-white">
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Shopping Cart
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              You have {totalItems} items in your cart
            </p>
          </div>

          <button
            onClick={clearCart}
            className="text-sm font-medium text-red-500 hover:text-red-700"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          {/* Cart Products */}
          <div className="space-y-4 lg:col-span-2">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-xl border bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                {/* Image */}
                <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-lg bg-gray-100 p-3">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-lg font-bold text-gray-900">
                      ${item.price}
                    </p>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-3 text-sm text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, "decrement")
                      }
                      disabled={item.quantity === 1}
                      className="h-9 w-9 rounded-lg border disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      -
                    </button>

                    <span className="w-6 text-center font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, "increment")
                      }
                      className="h-9 w-9 rounded-lg border"
                    >
                      +
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="text-right">
                    <p className="text-xs text-gray-500">
                      Item total
                    </p>
                    <p className="mt-1 font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-medium">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span className="font-medium">
                  ${shipping.toFixed(2)}
                </span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-xl font-bold">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button className="mt-8 w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800">
              Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Secure checkout · Easy returns
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ADDTOCART;
