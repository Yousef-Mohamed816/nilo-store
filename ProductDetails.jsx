import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    async function loadProduct() {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) throw new Error("Failed to load product");
        const data = await res.json();

        if (!active) return;
        setProduct(data);
        setActiveImage(data.thumbnail || data.images?.[0] || "");

        if (data.category) {
          const relRes = await fetch(
            `https://dummyjson.com/products/category/${data.category}?limit=5`
          );
          if (relRes.ok) {
            const relData = await relRes.json();
            const filtered = (relData.products || [])
              .filter((item) => item.id !== data.id)
              .slice(0, 4);
            if (active) setRelatedProducts(filtered);
          }
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProduct();
    window.scrollTo({ top: 0, behavior: "smooth" });

    return () => {
      active = false;
    };
  }, [id]);

  function handleAddToCart() {
    if (!product) return;
    navigate("/cart", { state: { product } });
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-16 text-center text-gray-500">
        Loading product details...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="text-lg font-semibold text-red-600">Product not found.</p>
        <Link
          to="/"
          className="mt-4 inline-block rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="text-sm font-medium text-emerald-700 hover:underline"
        >
          ← Back to store
        </Link>

        <Link
          to="/cart"
          className="rounded-xl border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
        >
          Cart Page →
        </Link>
      </div>

      {/* تفاصيل المنتج والصور المصغرة */}
      <div className="grid gap-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
        <div>
          <div className="flex h-80 items-center justify-center rounded-2xl border border-gray-100 bg-gray-50 p-6">
            <img
              src={activeImage || product.thumbnail}
              alt={product.title}
              className="max-h-full w-auto object-contain transition duration-300"
            />
          </div>

          {gallery.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {gallery.map((imgUrl, idx) => {
                const isSelected = (activeImage || product.thumbnail) === imgUrl;
                return (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border p-1.5 transition ${
                      isSelected
                        ? "border-emerald-700 bg-emerald-50/40 ring-2 ring-emerald-700/20"
                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.title} ${idx + 1}`}
                      className="max-h-full w-auto object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              {product.category}
            </span>
            {product.brand && (
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                {product.brand}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-gray-900">{product.title}</h1>

          <div className="flex items-center gap-4 text-sm text-gray-600">
            {product.rating !== undefined && <span>⭐ {product.rating}</span>}
            {product.stock !== undefined && (
              <span
                className={
                  product.stock > 0
                    ? "font-medium text-emerald-700"
                    : "text-red-600"
                }
              >
                {product.stock > 0
                  ? `In Stock (${product.stock})`
                  : "Out of Stock"}
              </span>
            )}
          </div>

          <p className="text-2xl font-bold text-emerald-700">${product.price}</p>

          <p className="border-t border-gray-100 pt-4 text-sm leading-relaxed text-gray-600">
            {product.description}
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-95"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* منتجات مشابهة */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 text-xl font-bold text-gray-900">
            Related Products
          </h2>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-600 hover:shadow-md"
              >
                <div className="mb-3 flex h-36 w-full items-center justify-center rounded-xl bg-gray-50 p-2">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="max-h-28 w-auto object-contain transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="line-clamp-1 text-sm font-bold text-gray-800 group-hover:text-emerald-700">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">
                    ${item.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetails;