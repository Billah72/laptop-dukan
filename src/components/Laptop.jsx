import React, { useEffect, useState } from "react";
import laptopsData from "../Data/laptop.json";

const Laptops = () => {
  const [laptops, setLaptops] = useState([]);

  useEffect(() => {
    setLaptops(laptopsData);
  }, []);

  return (
    <div className="px-6 py-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Laptops</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {laptops.map((laptop) => (
          <div
            key={laptop.id}
            className="bg-white shadow-md hover:shadow-lg rounded-xl overflow-hidden transition transform hover:-translate-y-1"
          >
            <img
              src={laptop.image}
              alt={laptop.title}
              className="w-full h-80 object-cover"
            />
            <div className="p-4 flex flex-col items-center text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-1">
                {laptop.title}
              </h3>
              <p className="text-sm text-gray-500 mb-2">{laptop.specs}</p>

              <div className="text-green-600 font-bold text-lg">
                ৳{laptop.price.toLocaleString()}
                {laptop.oldPrice && (
                  <span className="text-gray-400 line-through text-sm ml-2">
                    ৳{laptop.oldPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {laptop.save > 0 && (
                <span className="text-red-500 text-sm mt-1">
                  Save: ৳{laptop.save}
                </span>
              )}

              <button className="mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Laptops;
