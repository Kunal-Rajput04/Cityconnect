// src/components/FeatureCard.jsx
import { Wrench, Store, Star, MapPin, Clock, Shield } from "lucide-react";

const icons = {
  wrench: <Wrench className="w-12 h-12 text-blue-600" />,
  store: <Store className="w-12 h-12 text-green-600" />,
  star: <Star className="w-12 h-12 text-yellow-600" />,
  mapPin: <MapPin className="w-12 h-12 text-red-600" />,
  clock: <Clock className="w-12 h-12 text-purple-600" />,
  shield: <Shield className="w-12 h-12 text-teal-600" />,
};

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="mb-4">{icons[icon]}</div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}