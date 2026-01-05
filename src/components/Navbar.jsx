import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Search,
  Menu,
  X,
  User,
  Heart,
  ShoppingCart,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import LocationModal from "./LocationModal.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [search, setSearch] = useState("");
  const searchRef = useRef(null);

  const handleLogout = async () => {
    await logout?.(); // logout from context (handles navigation)
  };

  const onSubmitSearch = (e) => {
    e.preventDefault();
    // simple navigation to services page with query as state/param
    // you can change this to update a search context or route param
    navigate("/services", { state: { q: search } });
  };

  return (
    <>
      <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Logo + location */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate(user?.role === "provider" ? "/provider/dashboard" : "/")}
                className="flex items-center gap-2 focus:outline-none"
                aria-label="CityConnect home"
              >
                <MapPin className="w-8 h-8 text-blue-600" />
                <span className="hidden sm:inline text-2xl font-extrabold text-gray-900">
                  CityConnect
                </span>
              </button>

              {/* Location selector (like Swiggy) */}
              <button
                onClick={() => setShowLocationModal(true)}
                className="hidden md:flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg border border-gray-100 hover:shadow-sm focus:outline-none"
                aria-label="Choose location"
              >
                <MapPin className="w-4 h-4 text-gray-600" />
                <div className="text-left">
                  <p className="text-xs text-gray-500 leading-tight">Deliver to</p>
                  <p className="text-sm font-medium text-gray-800">
                    {user?.location?.address
                      ? user.location.address.length > 28
                        ? user.location.address.slice(0, 28) + "..."
                        : user.location.address
                      : "Set location"}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-500 ml-2" />
              </button>
            </div>

            {/* Middle: Search */}
            <div className="flex-1 px-4">
              <form
                onSubmit={onSubmitSearch}
                className="max-w-2xl mx-auto"
                role="search"
                aria-label="Search services"
              >
                <div className="relative">
                  <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    ref={searchRef}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    type="search"
                    placeholder="Search for services, stores or items"
                    className="w-full pl-10 pr-36 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                    aria-label="Search for services"
                  />
                  <div className="absolute right-1 top-1.5 flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => navigate("/offers")}
                      className="hidden sm:inline-flex items-center px-3 py-1 rounded-lg hover:bg-gray-100 text-sm text-gray-700"
                    >
                      <Heart className="w-4 h-4 mr-2 text-red-500" />
                      Offers
                      <ChevronRight className="w-4 h-4 ml-2 text-gray-400" />
                    </button>

                    <button
                      type="submit"
                      className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                      aria-label="Search"
                    >
                      Search
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => navigate("/cart")}
                className="relative p-2 rounded-lg hover:bg-gray-100 focus:outline-none"
                aria-label="Open cart"
              >
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {/* placeholder badge */}
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-semibold px-1.5 rounded-full">
                  3
                </span>
              </button>

              <button
                onClick={() => navigate("/provider/login")}
                className="hidden md:inline-flex items-center px-3 py-2 border border-gray-100 rounded-lg hover:bg-gray-50"
                aria-label="Partner login"
              >
                <span className="text-sm text-gray-700">Partner</span>
              </button>

              {/* Profile / Auth */}
              <div className="relative">
                {user ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate("/profile")}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 focus:outline-none"
                      aria-label="Open profile"
                    >
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                      </div>
                      <div className="hidden sm:flex flex-col text-left">
                        <span className="text-sm font-medium text-gray-800">
                          {user.name}
                        </span>
                        <span className="text-xs text-gray-500">{user.email}</span>
                      </div>
                    </button>

                    <button
                      onClick={handleLogout}
                      className="hidden sm:inline-flex items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                      aria-label="Logout"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate("/provider/login")}
                      className="hidden sm:inline-flex items-center px-3 py-2 rounded-lg hover:bg-gray-100"
                    >
                      <User className="w-5 h-5 mr-2" />
                      <span className="text-sm text-gray-700">Sign in</span>
                    </button>

                    {/* mobile sign-in icon */}
                    <button
                      onClick={() => navigate("/provider/login")}
                      className="inline-flex sm:hidden items-center px-2 py-2 rounded-lg hover:bg-gray-100"
                      aria-label="Sign in"
                    >
                      <User className="w-6 h-6 text-gray-700" />
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen((s) => !s)}
                className="inline-flex md:hidden items-center p-2 rounded-lg hover:bg-gray-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu content */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-3 space-y-2">
              <button
                onClick={() => {
                  setShowLocationModal(true);
                  setMobileOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
                aria-label="Set location"
              >
                <MapPin className="w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-500">Deliver to</p>
                  <p className="font-medium text-gray-800">
                    {user?.location?.address || "Set location"}
                  </p>
                </div>
              </button>

              <button
                onClick={() => {
                  navigate("/services");
                  setMobileOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
              >
                <Search className="w-5 h-5" />
                <span>Search Services</span>
              </button>

              <button
                onClick={() => {
                  navigate("/stores");
                  setMobileOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Nearby Stores</span>
              </button>

              <button
                onClick={() => {
                  navigate("/provider/login");
                  setMobileOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-3"
              >
                <User className="w-5 h-5" />
                <span>Partner Sign in</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Push content down (nav height) */}
      <div className="h-16" aria-hidden="true"></div>

      {/* Location Modal */}
      {showLocationModal && (
        <LocationModal onClose={() => setShowLocationModal(false)} onLocationSet={() => setShowLocationModal(false)} />
      )}
    </>
  );
}
