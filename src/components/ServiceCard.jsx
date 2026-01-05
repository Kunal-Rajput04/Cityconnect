import { Star, Phone, MapPin, Clock, Zap } from "lucide-react";

export default function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">{service.name}</h3>
          <p className="text-sm text-gray-600">{service.category}</p>
        </div>
        {service.emergency && (
          <div className="bg-red-100 text-red-700 px-3 py-1 rounded-full flex items-center space-x-1 text-xs font-medium">
            <Zap className="w-3 h-3" />
            <span>24/7</span>
          </div>
        )}
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2 text-gray-700">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{service.distance} km away</span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-gray-900">{service.rating}</span>
          </div>
          <span className="text-sm text-gray-500">
            ({service.reviewCount} reviews)
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span
            className={`text-sm font-medium ${
              service.available ? "text-green-600" : "text-red-600"
            }`}
          >
            {service.available ? "Available Now" : "Currently Unavailable"}
          </span>
        </div>
      </div>

      <a
        href={`tel:${service.phone}`}
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center space-x-2"
      >
        <Phone className="w-5 h-5" />
        <span>Call Now</span>
      </a>
    </div>
  );
}
