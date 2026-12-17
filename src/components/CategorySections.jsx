import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const sectionsConfig = [
  { title: "Smartphones", slug: "smartphones" },
  { title: "Laptops", slug: "laptops" },
  { title: "Tablets", slug: "tablets" },
  { title: "Accessories", slug: "mobile-accessories" },
];

function CategorySections() {
  const [sectionsData, setSectionsData] = useState({});

  useEffect(() => {
    let active = true;

    async function loadSections() {
      const entries = await Promise.all(
        sectionsConfig.map(async (sec) => {
          try {
            const res = await fetch(
              `https://dummyjson.com/products/category/${sec.slug}?limit=4`
            );
            const data = await res.json();
            return [sec.slug, data?.products || []];
          } catch {
            return [sec.slug, []];
          }
        })
      );

      if (active) {
        setSectionsData(Object.fromEntries(entries));
      }
    }

    loadSections();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-6 py-12">
      {sectionsConfig.map((sec) => {
        const products = sectionsData[sec.slug] || [];

        return (
          <section key={sec.slug}>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">{sec.title}</h2>
              {/* <Link
                to={`/products/${sec.slug}`}
                className="text-sm font-medium text-emerald-700 hover:underline"
              >
                Explore all →
              </Link> */}
            </div>

            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {products.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-600 hover:shadow-md"
                >
                  <div className="mb-3 flex h-36 items-center justify-center rounded-xl bg-gray-50 p-2">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="max-h-28 w-auto object-contain transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="line-clamp-1 text-sm font-bold text-gray-800 group-hover:text-emerald-700">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">
                    ${item.price}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default CategorySections;