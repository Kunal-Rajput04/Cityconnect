import { motion } from "framer-motion";

export default function RoleSelectModal({ onSelect, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md text-center"
      >
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Get Started</h2>
        <p className="text-gray-600 mb-6">Choose how you want to continue</p>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => onSelect("user")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-medium transition"
          >
            Continue as Customer
          </button>

          <button
            onClick={() => onSelect("owner")}
            className="border border-indigo-600 text-indigo-700 hover:bg-indigo-50 py-2.5 rounded-lg font-medium transition"
          >
            Continue as Service Provider
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-6 text-sm text-gray-500 hover:text-gray-700"
        >
          Cancel
        </button>
      </motion.div>
    </div>
  );
}
