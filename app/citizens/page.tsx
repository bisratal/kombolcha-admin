"use client";
import { useState } from "react";
import { getCitizens, createCitizen } from "@/lib/store";

export default function CitizensPage() {
  const [citizens, setCitizens] = useState(getCitizens());
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const filtered = citizens.filter(c => c.fullName.toLowerCase().includes(search.toLowerCase()));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    createCitizen({ fullName, phone, address });
    setCitizens(getCitizens());
    setFullName(""); setPhone(""); setAddress("");
    setShowForm(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Citizens</h1>
        <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
          {showForm ? "Cancel" : "Register Citizen"}
        </button>
      </div>

      <input type="text" placeholder="Search citizens..." value={search} onChange={e => setSearch(e.target.value)} className="mt-4 w-full max-w-md rounded-md border border-gray-300 px-3 py-2 text-sm" />

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm space-y-4">
          <input type="text" placeholder="Full name" value={fullName} onChange={e => setFullName(e.target.value)} required className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" />
          <input type="text" placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} required className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" />
          <input type="text" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" />
          <button type="submit" className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">Register</button>
        </form>
      )}

      <div className="mt-6 space-y-3">
        {filtered.map((c) => (
          <a key={c.id} href={`/citizens/${c.id}`} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
            <div>
              <div className="font-medium">{c.fullName}</div>
              <div className="text-sm text-gray-500">{c.phone} &middot; {c.address}</div>
            </div>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              c.status === "active" ? "bg-green-100 text-green-700" :
              c.status === "pending" ? "bg-yellow-100 text-yellow-700" :
              "bg-gray-100 text-gray-500"
            }`}>{c.status}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
