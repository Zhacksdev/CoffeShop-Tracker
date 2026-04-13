"use client";

import { useState } from "react";
import { useCoffeeList } from "../hooks/useCofeeList";
import { Coffee } from "../service/coffeListService";

import {
  Wifi,
  MapPin,
  Clock,
  House,
  Wind,
} from "@deemlol/next-icons";

export default function CoffeeSection() {
  const [city, setCity] = useState("Surabaya");
  const { data, loading } = useCoffeeList(city);

  const cities = ["Surabaya", "Malang", "Jakarta", "Bandung"];

  return (
    <section className="p-20 bg-[#f5f2ee] text-black">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-4xl font-bold">
          Kamu Lagi <br /> dimana?
        </h2>

        {/* Dropdown Kota */}
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border px-4 py-2 rounded-full"
        >
          
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Grid Coffee */}
      {!loading && (
        <div className="grid grid-cols-3 gap-8">
          {data.map((coffee: Coffee) => (
            <div
              key={coffee.id}
              className="bg-white rounded-2xl p-6 shadow-sm border"
            >
              <h3 className="text-xl font-semibold">{coffee.name}</h3>

              {/* ADDRESS */}
              <p className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                <MapPin size={16} className="text-gray-500" />
                {coffee.address}
              </p>

              {/* FEATURES */}
              <ul className="text-sm space-y-2 mb-4 text-gray-700">
                <li className="flex items-center gap-2">
                  <Wifi
                    size={16}
                    className={
                      coffee.wifi ? "text-green-600" : "text-gray-400"
                    }
                  />
                  {coffee.wifi ? "Wifi tersedia" : "Tidak ada wifi"}
                </li>

                {coffee.indoor && (
                  <li className="flex items-center gap-2">
                    <House size={16} className="text-gray-600" />
                    Indoor
                  </li>
                )}

                {coffee.outdoor && (
                  <li className="flex items-center gap-2">
                    <Wind size={16} className="text-green-600" />
                    Outdoor
                  </li>
                )}

                <li className="flex items-center gap-2">
                  <Clock size={16} className="text-gray-500" />
                  {coffee.opening_hours}
                </li>
              </ul>

              <button className="w-full bg-[#4b1d1d] text-white py-2 rounded-lg hover:opacity-90 transition">
                Selengkapnya
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}