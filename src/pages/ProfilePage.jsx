import { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { Camera, Loader2, MapPin, Mail, User } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  const [preview, setPreview] = useState(user?.profileImage || "");
  const [loading, setLoading] = useState(false);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show live preview
    const previewURL = URL.createObjectURL(file);
    setPreview(previewURL);

    // Upload to backend (Spring Boot)
    const formData = new FormData();
    formData.append("file", file);
    formData.append("email", user.email);

    try {
      setLoading(true);
      const res = await fetch("http://localhost:8080/api/user/upload-profile", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      alert(" Profile picture updated successfully!");
    } catch (err) {
      alert("❌ Error uploading image. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "This will permanently delete your account. Continue?"
    );

    if (!confirmDelete) return;

    try {
      await fetch("http://localhost:8080/api/user/delete", {
        method: "DELETE",
        credentials: "include",
      });

      localStorage.clear();
      window.location.href = "/";
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Failed to delete account");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center pt-24 px-4">
        <div className="bg-white/90 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-full max-w-xl transition-all border border-gray-100">
          {/* Profile Image Section */}
          <div className="flex flex-col items-center">
            <div className="relative inline-block mb-6">
              <img
                src={preview || "/default-avatar.png"}
                alt="Profile"
                className="w-36 h-36 rounded-full object-cover border-4 border-blue-600 shadow-md"
              />
              <label className="absolute bottom-2 right-2 bg-blue-600 p-2 rounded-full cursor-pointer hover:bg-blue-700 transition">
                {loading ? (
                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                ) : (
                  <Camera className="w-5 h-5 text-white" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* User Name & Email */}
            <h2 className="text-3xl font-bold text-gray-900 mb-1">
              {user?.name || "User Name"}
            </h2>
            <p className="text-gray-500 flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <span>{user?.email}</span>
            </p>
          </div>

          {/* Divider */}
          <div className="my-8 border-t border-gray-200"></div>

          {/* Account Details */}
          <div className="space-y-5">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Account Details
            </h3>

            <DetailRow
              icon={<User />}
              label="Role"
              value={user?.role || "Customer"}
            />
            <DetailRow
              icon={<MapPin />}
              label="Location"
              value={user?.location?.address || "Not set"}
            />
          </div>
          <button
            onClick={handleDeleteAccount}
            className="mt-8 w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition"
          >
            Delete Account
          </button>
        </div>
      </div>
    </>
  );
}

/* ✅ Reusable Detail Row Component */
function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-center bg-gray-50 rounded-xl px-5 py-4 hover:bg-gray-100 transition">
      <div className="text-blue-600 w-6 h-6 mr-3">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}
