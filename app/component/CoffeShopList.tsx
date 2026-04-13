"use client";

import { useState } from "react";
import { useCoffeeList } from "../hooks/useCofeeList";
import { Coffee } from "../service/coffeListService";
import { City } from "../types/cityTypes";

import { Wifi, MapPin, Clock, House, Wind, ChevronDown } from "@deemlol/next-icons";

export default function CoffeeSection() {
  const [city, setCity] = useState<City>("Surabaya");
  const [open, setOpen] = useState(false);

  const { data, loading } = useCoffeeList(city);

  const cities: City[] = ["Surabaya", "Malang", "Jakarta", "Bandung"];

  return (
    <section className="px-6 md:px-20 py-16 bg-[#f5f2ee] text-black">
      
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        
        <h2 className="text-3xl md:text-4xl font-bold">
          Kamu Lagi <br /> dimana?
        </h2>

        {/* 🔥 CUSTOM DROPDOWN */}
        <div className="relative w-full md:w-auto">
          <button
            onClick={() => setOpen(!open)}
            className="w-full md:w-auto flex items-center justify-between gap-2 border px-4 py-2 rounded-full bg-white"
          >
            {city}
            <ChevronDown size={16} />
          </button>

          {open && (
            <div className="absolute mt-2 w-full bg-white border rounded-xl shadow-lg z-10">
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCity(c);
                    setOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 🔥 LOADING STATE */}
      {loading && (
        <div className="flex justify-center items-center h-50">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-black"></div>
        </div>
      )}

      {/* 🔥 GRID */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {data.map((coffee: Coffee) => (
            <div
              key={coffee.id}
              className="bg-white rounded-2xl p-6 shadow-sm border hover:shadow-md transition"
            >
              <h3 className="text-lg md:text-xl font-semibold">
                {coffee.name}
              </h3>

              {/* ADDRESS */}
              <p className="text-sm text-gray-500 mb-4 flex items-center gap-2">
                <MapPin size={16} />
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
                    <House size={16} />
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
                  <Clock size={16} />
                  {coffee.opening_hours}
                </li>
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}