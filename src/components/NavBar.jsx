import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mt-4 flex h-14 items-center justify-between rounded-2xl border border-white/20 bg-white/70 backdrop-blur-xl shadow-sm">

          <Link to="/" className="ml-4 text-lg font-semibold">
            Campus<span className="font-bold">Market</span>
          </Link>

          <div className="mr-4 flex items-center gap-4 text-sm font-medium">
            <Link
              to="/post"
              className="text-gray-700 hover:text-black transition"
            >
              Sell
            </Link>

            <Link
              to="/login"
              className="rounded-full bg-black px-5 py-2 text-white hover:bg-gray-900 transition"
            >
              Login
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default NavBar;
