import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Wrench, Store, LogOut, Navigation } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import LocationModal from "../components/LocationModal.jsx";

import { stats } from "../data/stats.js";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [showLocationModal, setShowLocationModal] = useState(!user?.location);
  const navigate = useNavigate();

  const handleLocationSet = () => {
    setShowLocationModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <MapPin className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-800">
                CityConnect
              </span>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Location Button */}
              <button
                onClick={() => setShowLocationModal(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <Navigation className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-700">
                  {user?.location?.address || "Set Location"}
                </span>
              </button>

              {/* Profile Avatar + User Info + Logout */}
              <div className="flex items-center space-x-3">
                {/* User Info */}
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.name}
                  </p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>

                {/* Profile Avatar (Initials / Photo later) */}
                <button
                  onClick={() => navigate("/profile")}
                  className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold hover:bg-blue-700 transition-colors"
                  title="Profile"
                >
                  {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                </button>

                {/* Logout */}
                <button
                  onClick={logout}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Greeting */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Hello, {user?.name}!
          </h1>
          <p className="text-xl text-gray-600">
            What are you looking for today?
          </p>
        </div>

        {/* Options */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Services Card */}
          <OptionCard
            onClick={() => navigate("/services")}
            color="blue"
            icon={<Wrench className="w-10 h-10" />}
            title="Local Services"
            description="Find trusted plumbers, electricians, carpenters, and other essential service providers in your area."
            action="Explore Services"
          />

          {/* Stores Card */}
          <OptionCard
            onClick={() => navigate("/stores")}
            color="green"
            icon={<Store className="w-10 h-10" />}
            title="Nearby Stores"
            description="Discover grocery stores, pharmacies, hardware shops, and more near you. Get details and directions."
            action="Browse Stores"
          />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
          {stats.map((s, idx) => (
            <StatCard key={idx} number={s.number} label={s.label} />
          ))}
        </div>
      </main>

      {/* Location Modal */}
      {showLocationModal && (
        <LocationModal
          onClose={() => user?.location && setShowLocationModal(false)}
          onLocationSet={handleLocationSet}
        />
      )}
    </div>
  );
}

/* --- Sub Components --- */
function OptionCard({ onClick, color, icon, title, description, action }) {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    green:
      "bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white",
  };

  return (
    <button
      onClick={onClick}
      className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all p-10 text-left transform hover:scale-105"
    >
      <div
        className={`${colorClasses[color]} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-colors`}
      >
        {icon}
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-3">{title}</h2>
      <p className="text-gray-600 text-lg mb-4">{description}</p>
      <div
        className={`flex items-center space-x-2 font-medium ${
          color === "blue" ? "text-blue-600" : "text-green-600"
        }`}
      >
        <span>{action}</span>
        <span className="transform group-hover:translate-x-2 transition-transform">
          →
        </span>
      </div>
    </button>
  );
}

function StatCard({ number, label }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
      <p className="text-3xl font-bold text-blue-600 mb-2">{number}</p>
      <p className="text-gray-600">{label}</p>
    </div>
  );
}
