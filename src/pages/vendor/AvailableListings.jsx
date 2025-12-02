import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AvailableListings() {
  const [listings, setListings] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/vendor/listings", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setListings(res.data))
    .catch(() => console.log("Error loading listings"));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">
        Available Waste Listings 🗂
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map(item => (
          <div key={item.id} className="bg-white p-5 border rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold text-slate-700">{item.type}</h2>
            <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
            <p className="text-sm text-slate-500">Location: {item.location}</p>

            <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 w-full">
              Place Bid
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
