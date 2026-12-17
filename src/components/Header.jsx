
import { Link } from "react-router-dom";


function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="flex items-center justify-between px-8 py-5 gap-8">

        <Link to="/" className="flex items-center gap-3">
          <span className="bg-emerald-700 text-white p-3 rounded-xl font-bold">
            N
          </span>
          <span className="text-2xl font-extrabold text-slate-900">
            Nilo
          </span>
        </Link>

        <input
          type="search"
          placeholder="Search products..."
          className="hidden md:block w-1/3 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        />

        <nav className="flex items-center gap-8 text-slate-700">
          <Link to="/" className="transition duration-300 hover:text-emerald-700 hover:-translate-y-1">
            Home
          </Link>

          <Link to="/products" className="transition duration-300 hover:text-emerald-700 hover:-translate-y-1">
            Products
          </Link>

          <Link to="/cart" className="transition duration-300 hover:text-emerald-700 hover:-translate-y-1">
            Cart 🛒
          </Link>

          
         
            <Link
            to="/login"
            className="rounded-full bg-slate-900 px-6 py-3 text-white transition duration-300 hover:bg-emerald-700 hover:shadow-lg"
          >
            Login
          </Link>

        </nav>

      </div>
    
        
    </header>
      
  );
}

export default Header;
