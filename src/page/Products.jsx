import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CATEGORIES = [
  { slug: "all", label: "All Products" },
  { slug: "smartphones", label: "Phones" },
  { slug: "laptops", label: "Laptops" },
  { slug: "tablets", label: "Tablets" },
  { slug: "mobile-accessories", label: "Accessories" },
];

function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [active, setActive] = useState("all");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let isMounted = true;

    Promise.all(
      CATEGORIES.slice(1).map(({ slug }) =>
        fetch(`https://dummyjson.com/products/category/${slug}?limit=0`).then(
          (res) => {
            if (!res.ok) throw new Error(res.status);
            return res.json();
          }
        )
      )
    )
      .then((data) => {
        if (!isMounted) return;
        setProducts(data.flatMap((item) => item.products));
        setStatus("ready");
      })
      .catch(() => {
        if (!isMounted) return;
        setStatus("error");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const visible =
    active === "all"
      ? products
      : products.filter((p) => p.category === active);

  function handleAddToCart(product) {
    navigate("/cart", { state: { product } });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
            <p className="mt-2 text-gray-500">
              Discover our latest electronics products.
            </p>
          </div>

          <Link
            to="/cart"
            className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
          >
            Go to Cart →
          </Link>
        </header>

        <nav className="mb-10 flex flex-wrap gap-3">
          {CATEGORIES.map(({ slug, label }) => (
            <button
              key={slug}
              type="button"
              onClick={() => setActive(slug)}
              aria-pressed={active === slug}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                active === slug
                  ? "bg-emerald-700 text-white"
                  : "border border-gray-200 bg-white text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {status === "loading" && (
          <p className="py-10 text-center text-gray-500">
            Loading products...
          </p>
        )}

        {status === "error" && (
          <p className="py-10 text-center text-red-500">
            Products couldn't load. Please refresh the page.
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div>
                <Link
                  to={`/product/${product.id}`}
                  className="block overflow-hidden bg-gray-100 p-4"
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    loading="lazy"
                    className="h-52 w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </Link>

                <div className="p-5 pb-0">
                  <Link to={`/product/${product.id}`}>
                    <h2 className="mb-2 truncate text-lg font-bold text-gray-800 transition group-hover:text-emerald-700">
                      {product.title}
                    </h2>
                  </Link>

                  <p className="mb-4 line-clamp-2 text-sm text-gray-500">
                    {product.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 p-5 pt-3">
                <span className="text-xl font-bold text-emerald-700">
                  ${product.price.toLocaleString("en-US")}
                </span>

                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="shrink-0 whitespace-nowrap rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-95"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;

