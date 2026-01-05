import { Star, Phone, MapPin, Clock } from "lucide-react";

export default function StoreCard({ store }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{store.name}</h3>
        <p className="text-sm text-gray-600">{store.category}</p>
        <p className="text-sm text-gray-500">Owner: {store.owner}</p>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-2 text-gray-700">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{store.distance} km away</span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-gray-900">{store.rating}</span>
          </div>
          <span className="text-sm text-gray-500">
            ({store.reviewCount} reviews)
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-700">{store.timings}</span>
        </div>
      </div>

      <a
        href={`tel:${store.phone}`}
        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center space-x-2"
      >
        <Phone className="w-5 h-5" />
        <span>Call Store</span>
      </a>
    </div>
  );
}
