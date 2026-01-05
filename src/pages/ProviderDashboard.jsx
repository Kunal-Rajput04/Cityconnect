// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Plus, LogOut, Store } from "lucide-react";
// import axios from "../utils/axiosInstance";
// import { useNavigate } from "react-router-dom";

// export default function ProviderDashboard() {
//   const [stores, setStores] = useState([]);
//   const [provider, setProvider] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [form, setForm] = useState({
//     name: "",
//     category: "",
//     ownerName: "",
//     phone: "",
//     rating: "",
//     reviewCount: "",
//     latitude: "",
//     longitude: "",
//     timings: "",
//   });
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Fetch provider details
//     axios
//       .get("/provider/auth/me", { withCredentials: true })
//       .then((res) => setProvider(res.data.provider))
//       .catch(() => navigate("/provider/login"));

//     // Fetch provider stores
//     axios
//       .get("/stores/my", { withCredentials: true })
//       .then((res) => setStores(res.data.stores))
//       .catch((err) => console.error(err));
//   }, []);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleAddStore = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("/stores/add", form, { withCredentials: true });
//       setShowModal(false);
//       setForm({
//         name: "",
//         category: "",
//         ownerName: "",
//         phone: "",
//         rating: "",
//         reviewCount: "",
//         latitude: "",
//         longitude: "",
//         timings: "",
//       });
//       // Refresh list
//       const res = await axios.get("/stores/my", { withCredentials: true });
//       setStores(res.data.stores);
//     } catch (error) {
//       console.error(error);
//       alert("Failed to add store");
//     }
//   };

//   const handleLogout = async () => {
//     await axios.post("/provider/auth/logout", {}, { withCredentials: true });
//     navigate("/");
//   };

//   const handleDeleteProvider = async () => {
//     if (
//       !window.confirm("This will delete your account and all stores. Continue?")
//     )
//       return;

//     try {
//       await fetch("http://localhost:8080/api/provider/auth/delete", {
//         method: "DELETE",
//         credentials: "include",
//       });

//       localStorage.clear();
//       window.location.href = "/";
//     } catch {
//       alert("Failed to delete provider account");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
//       {/* Header */}
//       <header className="flex justify-between items-center px-8 py-6 shadow-md bg-white/80 backdrop-blur-md">
//         <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
//           <Store className="w-6 h-6 text-blue-600" />
//           {provider ? `${provider.name}'s Dashboard` : "Loading..."}
//         </h1>
//         <button
//           onClick={handleLogout}
//           className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all"
//         >
//           <LogOut className="w-4 h-4" /> Logout
//         </button>

        
//       </header>

//       {/* Body */}
//       <main className="container mx-auto px-6 py-10">
//         {/* Add Store Button */}
//         <div className="flex justify-between items-center mb-8">
//           <h2 className="text-3xl font-semibold text-gray-800">
//             My Stores ({stores.length})
//           </h2>
//           <button
//             onClick={() => setShowModal(true)}
//             className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
//           >
//             <Plus className="w-5 h-5" /> Add Store
//           </button>

//           {/* delete acc */}
//                   <button
//                     onClick={handleDeleteProvider}
//                     className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl"
//                   >
//                     Delete Partner Account
//                   </button>
//         </div>

//         {/* Store Cards */}
//         {stores.length === 0 ? (
//           <p className="text-gray-500 text-center mt-20">
//             No stores added yet. Click <b>Add Store</b> to get started!
//           </p>
//         ) : (
//           <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
//             {stores.map((store) => (
//               <motion.div
//                 key={store.id}
//                 whileHover={{ scale: 1.03 }}
//                 className="bg-white p-5 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl transition"
//               >
//                 <h3 className="text-xl font-semibold text-gray-800 mb-2">
//                   {store.name}
//                 </h3>
//                 <p className="text-gray-600 text-sm mb-1">
//                   Category:{" "}
//                   <span className="font-medium">{store.category}</span>
//                 </p>
//                 <p className="text-gray-600 text-sm mb-1">
//                   Phone: <span className="font-medium">{store.phone}</span>
//                 </p>
//                 <p className="text-gray-600 text-sm mb-1">
//                   Rating: ⭐ {store.rating || "N/A"}
//                 </p>
//                 <p className="text-gray-600 text-sm">
//                   Timings: {store.timings || "Not set"}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         )}
//       </main>

//       {/* Add Store Modal */}
//       <AnimatePresence>
//         {showModal && (
//           <motion.div
//             className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               initial={{ scale: 0.9, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.9, opacity: 0 }}
//               className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl"
//             >
//               <h2 className="text-2xl font-bold text-gray-800 mb-4">
//                 Add New Store
//               </h2>
//               <form onSubmit={handleAddStore} className="space-y-3">
//                 {[
//                   "name",
//                   "category",
//                   "ownerName",
//                   "phone",
//                   "rating",
//                   "reviewCount",
//                   "latitude",
//                   "longitude",
//                   "timings",
//                 ].map((field) => (
//                   <input
//                     key={field}
//                     name={field}
//                     placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
//                     value={form[field]}
//                     onChange={handleChange}
//                     required={["name", "category", "phone"].includes(field)}
//                     className="w-full border border-gray-200 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//                   />
//                 ))}

//                 <div className="flex justify-end gap-3 pt-3">
//                   <button
//                     type="button"
//                     onClick={() => setShowModal(false)}
//                     className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//                   >
//                     Add Store
//                   </button>
                  

                  
//                 </div>
//                 <div>
                  
//                 </div>
//               </form>
//             </motion.div>
//           </motion.div>

          
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, LogOut, Store, Trash2, MapPin, Navigation } from "lucide-react";
import axios from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import PlaceSearch from "../components/PlaceSearch";

export default function ProviderDashboard() {
  const [stores, setStores] = useState([]);
  const [provider, setProvider] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    ownerName: "",
    phone: "",
    rating: "",
    reviewCount: "",
    address: "",
    latitude: null,
    longitude: null,
    timings: "",
  });

  useEffect(() => {
    loadProvider();
    loadStores();
  }, []);

  const loadProvider = async () => {
    try {
      const res = await axios.get("/provider/auth/me");
      setProvider(res.data.provider);
    } catch {
      navigate("/provider/login");
    }
  };

  const loadStores = async () => {
    try {
      const res = await axios.get("/stores/my");
      setStores(res.data.stores);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleGooglePlaceSelect = ({ lat, lng, address }) => {
    setForm((prev) => ({
      ...prev,
      address,
      latitude: lat,
      longitude: lng,
    }));
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        // Reverse geocode
        const geocoder = new google.maps.Geocoder();
        geocoder.geocode(
          { location: { lat, lng } },
          (results, status) => {
            if (status === "OK" && results[0]) {
              setForm((prev) => ({
                ...prev,
                address: results[0].formatted_address,
                latitude: lat,
                longitude: lng,
              }));
            }
          }
        );
      },
      () => alert("Failed to detect location")
    );
  };

  const handleAddStore = async (e) => {
    e.preventDefault();

    if (!form.address || !form.latitude || !form.longitude) {
      alert("Please choose an address using search or Detect Location");
      return;
    }

    const cleanData = {
      ...form,
      rating: form.rating ? Number(form.rating) : null,
      reviewCount: form.reviewCount ? Number(form.reviewCount) : null,
    };

    try {
      await axios.post("/stores/add", cleanData);
      setShowModal(false);
      setForm({
        name: "",
        category: "",
        ownerName: "",
        phone: "",
        rating: "",
        reviewCount: "",
        address: "",
        latitude: null,
        longitude: null,
        timings: "",
      });
      loadStores();
    } catch (err) {
      alert(err.response?.data?.error || "Failed to add store");
    }
  };

  const handleLogout = async () => {
    await axios.post("/provider/auth/logout");
    navigate("/");
  };

  const handleDeleteProvider = async () => {
    if (!window.confirm("Delete account & all stores?")) return;
    await axios.delete("/provider/auth/delete");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">

      {/* HEADER */}
      <header className="flex justify-between items-center px-8 py-6 shadow-md bg-white/80 backdrop-blur-md">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Store className="w-6 h-6 text-blue-600" />
          {provider ? `${provider.name}'s Dashboard` : "Loading..."}
        </h1>

        <div className="flex gap-3">
          <button
            onClick={handleDeleteProvider}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Delete Account
          </button>

          <button
            onClick={handleLogout}
            className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </header>

      {/* MAIN */}
      <main className="container mx-auto px-6 py-10">
        <div className="flex justify-between mb-8">
          <h2 className="text-3xl font-semibold">My Stores ({stores.length})</h2>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus className="w-5 h-5" /> Add Store
          </button>
        </div>

        {/* STORE LIST */}
        {stores.length === 0 ? (
          <p className="text-center text-gray-500 mt-12">
            No stores added yet
          </p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {stores.map((s) => (
              <motion.div
                key={s.id}
                className="bg-white p-5 rounded-2xl border shadow hover:shadow-xl"
                whileHover={{ scale: 1.03 }}
              >
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="text-gray-600">📍 {s.address}</p>
                <p className="text-gray-600">📞 {s.phone}</p>
                <p className="text-gray-600">⭐ {s.rating || "N/A"}</p>
                <p className="text-gray-600">⏳ {s.timings}</p>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* ADD STORE MODAL */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl"
            >
              <h2 className="text-2xl font-bold mb-4">Add Store</h2>

              <form onSubmit={handleAddStore} className="space-y-3">

                {/* Google Search Box */}
                <PlaceSearch onSelect={handleGooglePlaceSelect} />

                {/* Detect Location Button */}
                <button
                  type="button"
                  onClick={detectLocation}
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg w-full mt-3"
                >
                  <Navigation className="w-4 h-4" />
                  Detect My Location
                </button>

                {/* Inputs */}
                {[
                  "name",
                  "category",
                  "ownerName",
                  "phone",
                  "rating",
                  "reviewCount",
                  "timings",
                ].map((field) => (
                  <input
                    key={field}
                    name={field}
                    placeholder={field}
                    value={form[field]}
                    onChange={handleChange}
                    required={["name", "category", "phone"].includes(field)}
                    className="w-full border border-gray-300 px-4 py-2 rounded-lg"
                  />
                ))}

                {/* Readonly Address */}
                <input
                  value={form.address}
                  className="w-full px-4 py-2 border rounded-lg bg-gray-100"
                  placeholder="Selected Address"
                  readOnly
                />

                <div className="flex justify-between mt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-lg border"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                  >
                    Add Store
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

