import React from "react";

const VendorListings = () => {
  const listings = [
    {
      id: 1,
      title: "Old books & paper",
      quantity: "40 kg",
      location: "Jayanagar, Bengaluru",
      endsIn: "1h 20m",
      topBid: "₹11 / kg",
    },
    {
      id: 2,
      title: "Mixed cardboard",
      quantity: "25 kg",
      location: "BTM Layout, Bengaluru",
      endsIn: "3h 05m",
      topBid: "₹8 / kg",
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-800">
        Open client listings
      </h2>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {listings.map((l) => (
          <div
            key={l.id}
            className="bg-white rounded-xl border p-4 flex flex-col justify-between"
          >
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-800">
                {l.title}
              </h3>
              <p className="text-sm text-slate-500">
                {l.quantity} • {l.location}
              </p>
              <p className="text-xs text-amber-600 font-medium">
                Ends in {l.endsIn}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Current top bid</p>
                <p className="text-sm font-semibold text-slate-900">
                  {l.topBid}
                </p>
              </div>
              <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primaryDark">
                Place bid
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VendorListings;
