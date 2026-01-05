import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin } from "lucide-react";
import AuthModal from "../components/AuthModal.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import { features } from "../data/features.js";
import { steps } from "../data/steps.js";
import StepCard from "../components/StepCard.jsx";
import RoleSelectModal from "../components/RoleSelectModal.jsx"; // 🔹 New modal

export default function LandingPage() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const navigate = useNavigate();

  // 🔹 Handle what happens when user chooses their role
  const handleRoleSelect = (role) => {
    setShowRoleModal(false);
    if (role === "user") {
      setShowAuthModal(true); // open existing customer Auth modal
    } else if (role === "owner") {
      navigate("/provider/signup"); // go to modern provider signup page
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-8 h-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">CityConnect</span>
          </div>
          <button
            onClick={() => setShowRoleModal(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Get Started
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          New to the City?
          <br />
          <span className="text-blue-600">We've Got You Covered</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Find trusted local services, stores, and everything you need in your
          neighborhood. Connect with plumbers, electricians, grocery stores, and
          more.
        </p>
        <button
          onClick={() => setShowRoleModal(true)}
          className="px-8 py-4 bg-blue-600 text-white text-lg rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
        >
          Start Exploring
        </button>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <FeatureCard key={i} {...f} />
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-16 bg-white rounded-3xl shadow-xl my-16">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <StepCard
              key={index}
              number={step.number}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <MapPin className="w-6 h-6" />
            <span className="text-xl font-bold">CityConnect</span>
          </div>
          <p className="text-gray-400">
            Connecting you with your local community
          </p>
          
        </div>
      </footer>

      {/* 🔹 Modals */}
      {showRoleModal && (
        <RoleSelectModal
          onSelect={handleRoleSelect}
          onClose={() => setShowRoleModal(false)}
        />
      )}
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </div>
  );
}
