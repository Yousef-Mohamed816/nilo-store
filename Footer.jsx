import { Link } from "react-router-dom";

const QUICK_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/cart", label: "Shopping Cart" },
];

const CATEGORIES = [
  { label: "Smartphones", to: "/products" },
  { label: "Laptops", to: "/products" },
  { label: "Tablets", to: "/products" },
  { label: "Accessories", to: "/products" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-emerald-800 text-emerald-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* نبذة عن المتجر */}
          <div className="space-y-3 lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sm font-bold text-emerald-800">
                N
              </span>
              <span className="text-xl font-bold text-white">Nilo</span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-emerald-100/90">
              Modern electronics store with fast product browsing, detailed
              product views, and an interactive shopping cart.
            </p>
          </div>

          {/* روابط سريعة */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-emerald-100 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* التصنيفات */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <Link
                    to={cat.to}
                    className="text-emerald-100 transition hover:text-white"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* أسفل الفوتر */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-emerald-700 pt-6 text-xs text-emerald-100/80 sm:flex-row">
          <p>© {currentYear} Nilo Store. All rights reserved.</p>
          <p>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;