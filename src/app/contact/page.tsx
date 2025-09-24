"use client";
import React, { useState } from "react";

const MedicineContactPage: React.FC = () => {
  const [page, setPage] = useState<"home" | "contact">("contact");

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-red-700 text-white flex flex-col">

      {/* Header */}
      <header className="flex justify-end gap-6 py-6 px-8 bg-black/50 shadow-md w-full fixed top-0 z-50">
        <button
          className={`px-5 py-2 rounded-lg font-semibold hover:bg-white/20 transition ${
            page === "home" ? "bg-white/20" : ""
          }`}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={`px-5 py-2 rounded-lg font-semibold hover:bg-white/20 transition ${
            page === "contact" ? "bg-white/20" : ""
          }`}
          onClick={() => setPage("contact")}
        >
          Contact
        </button>
      </header>

      {/* Contact Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-32 space-y-12 text-center">

        <div className="space-y-6 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold animate-bounce">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl animate-fadeIn">
            Have questions, suggestions, or want to collaborate? Reach out to us for guidance and support.
          </p>
          <p className="text-lg md:text-xl animate-fadeIn">
            <strong>Email:</strong> support@medicineportal.com
          </p>
          <p className="text-lg md:text-xl animate-fadeIn">
            <strong>Phone:</strong> +92 300 1234567
          </p>
          <p className="text-lg md:text-xl animate-fadeIn">
            <strong>Address:</strong> 789 Health Street, Karachi, Pakistan
          </p>
          <button className="mt-4 bg-white text-red-700 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-red-100 transition duration-300 animate-pulse">
            Contact Now
          </button>
        </div>

      </main>
    </div>
  );
};

export default MedicineContactPage;
