import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const STORAGE_KEY = "nilo_cart_items_v1";

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function Cart() {
  const location = useLocation();
  const [items, setItems] = useState(loadCartFromStorage);

  // استقبال منتج جاي من زر Add to Cart عبر navigate("/cart", { state: { product } })
  useEffect(() => {
    const incomingProduct = location.state?.product;
    if (!incomingProduct || !incomingProduct.id) return;

    setItems((prev) => {
      const idx = prev.findIndex((item) => item.id === incomingProduct.id);
      if (idx !== -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: incomingProduct.id,
          title: incomingProduct.title,
          price: Number(incomingProduct.price) || 0,
          thumbnail:
            incomingProduct.thumbnail || incomingProduct.images?.[0] || "",
          category: incomingProduct.category || "",
          quantity: 1,
        },
      ];
    });

    window.history.replaceState({}, document.title);
  }, [location.state]);

  // حفظ التعديلات في localStorage تلقائياً
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // تجاهل أخطاء التخزين
    }
  }, [items]);

  function handleIncrease(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function handleDecrease(id) {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemove(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClear() {
    setItems([]);
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="mt-1 text-sm text-gray-500">
              {totalCount > 0
                ? `${totalCount} item(s) in your cart`
                : "Your cart is currently empty."}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {items.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
              >
                Clear Cart
              </button>
            )}

            <Link
              to="/products"
              className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-emerald-700 hover:text-emerald-700"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">
            <p className="text-lg font-semibold text-gray-800">
              No products in your cart yet
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Browse our products and click Add to Cart to start your order.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-block rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {items.map((item) => {
                const unitPrice = Number(item.price) || 0;
                const itemSubtotal = unitPrice * item.quantity;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <Link
                        to={`/product/${item.id}`}
                        className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gray-50 p-2"
                      >
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="max-h-full w-auto object-contain"
                        />
                      </Link>

                      <div>
                        <Link
                          to={`/product/${item.id}`}
                          className="text-base font-bold text-gray-900 transition hover:text-emerald-700"
                        >
                          {item.title}
                        </Link>
                        {item.category && (
                          <p className="mt-0.5 text-xs capitalize text-gray-500">
                            {item.category}
                          </p>
                        )}
                        <p className="mt-1 text-xs font-medium text-gray-500">
                          Unit price: ${unitPrice.toFixed(2)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                      {/* أزرار الزيادة والنقصان */}
                      <div className="inline-flex items-center rounded-xl border border-gray-200 bg-gray-50">
                        <button
                          type="button"
                          onClick={() => handleDecrease(item.id)}
                          aria-label="Decrease quantity"
                          className="px-3 py-1.5 text-base font-bold text-gray-700 transition hover:text-emerald-700"
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center text-sm font-bold text-gray-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleIncrease(item.id)}
                          aria-label="Increase quantity"
                          className="px-3 py-1.5 text-base font-bold text-gray-700 transition hover:text-emerald-700"
                        >
                          +
                        </button>
                      </div>

                      {/* السعر الإجمالي للمنتج وحذفه */}
                      <div className="min-w-24 text-right">
                        <p className="text-base font-bold text-emerald-700">
                          ${itemSubtotal.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          className="mt-1 text-xs font-medium text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ملخص السعر النهائي */}
            <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900">Order Summary</h2>

              <div className="mt-4 space-y-3 border-b border-gray-100 pb-4 text-sm">
                <div className="flex items-center justify-between text-gray-600">
                  <span>Total Items</span>
                  <span className="font-semibold text-gray-900">{totalCount}</span>
                </div>
                <div className="flex items-center justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-emerald-700">Free</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between font-bold text-gray-900">
                <span>Total Price</span>
                <span className="text-2xl text-emerald-700">
                  ${totalPrice.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>

              <button
                type="button"
                className="mt-6 w-full rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-[0.99]"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;