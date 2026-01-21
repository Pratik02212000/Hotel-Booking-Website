import React, { useState } from "react";
import { assets } from "../assets/assets";

const HotelRegisterPopup = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Open Popup Button */}
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Register Your Hotel
      </button>

      {/* Popup */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 px-4">
          
          <div className="bg-white rounded-lg shadow-lg max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden relative">
            
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-xl font-bold text-gray-600"
            >
              ✕
            </button>

            {/* Left Image Section */}
            <div className="hidden md:block">
              <img
                src={assets.regImage}
                alt="Hotel"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Right Form Section */}
            <form className="p-6 space-y-4">
              <h2 className="text-2xl font-semibold mb-4">
                Hotel Registration
              </h2>

              <input
                type="text"
                placeholder="Hotel Name"
                className="w-full border p-3 rounded"
                required
              />

              <input
                type="text"
                placeholder="Address"
                className="w-full border p-3 rounded"
                required
              />

              <input
                type="text"
                placeholder="City"
                className="w-full border p-3 rounded"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Price / Night"
                  className="border p-3 rounded"
                />
                <input
                  type="number"
                  placeholder="Total Rooms"
                  className="border p-3 rounded"
                />
              </div>

              <textarea
                placeholder="Hotel Description"
                className="w-full border p-3 rounded"
                rows="3"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition"
              >
                Submit Hotel
              </button>
            </form>

          </div>
        </div>
      )}
    </>
  );
};

export default HotelRegisterPopup;
