"use client";
import { use, useState } from "react";
import { getCitizen, getPermitsByCitizen, createPermit } from "@/lib/store";

export default function CitizenDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const citizen = getCitizen(id);
  const [permits, setPermits] = useState(citizen ? getPermitsByCitizen(citizen.id) : []);
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState<"business" | "construction" | "event" | "other">("business");
  const [description, setDescription] = useState("");

  if (!citizen) return <div className="text-center py-12 text-gray-500">Citizen not found</div>;

  function handlePermit(e: React.FormEvent) {
    e.preventDefault();
    createPermit({ citizenId: citizen!.id, type, description });
    setPermits(getPermitsByCitizen(citizen!.id));
    setDescription("");
    setShowForm(false);
  }

  return (
    <div>
      <a href="/citizens" className="text-sm text-green-600 hover:underline">&larr; Back to citizens</a>
      <div className="mt-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">{citizen.fullName}</h1>
        <div className="mt-2 space-y-1 text-sm text-gray-500">
          <div>Phone: {citizen.phone}</div>
          <div>Address: {citizen.address}</div>
          <div>Registered: {citizen.registeredAt}</div>
        </div>
        <span className={`mt-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
          citizen.status === "active" ? "bg-green-100 text-green-700" :
          citizen.status === "pending" ? "bg-yellow-100 text-yellow-700" :
          "bg-gray-100 text-gray-500"
        }`}>{citizen.status}</span>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Permits ({permits.length})</h2>
          <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
            {showForm ? "Cancel" : "New Permit"}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handlePermit} className="mt-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm space-y-4">
            <select value={type} onChange={e => setType(e.target.value as typeof type)} className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm">
              <option value="business">Business</option>
              <option value="construction">Construction</option>
              <option value="event">Event</option>
              <option value="other">Other</option>
            </select>
            <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required rows={3} className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm" />
            <button type="submit" className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">Submit Permit</button>
          </form>
        )}

        <div className="mt-4 space-y-3">
          {permits.map(p => (
            <div key={p.id} className="flex items-center justify-between rounded-md border border-gray-200 bg-white p-3">
              <div>
                <div className="font-medium">{p.type.charAt(0).toUpperCase() + p.type.slice(1)}</div>
                <div className="text-sm text-gray-500">{p.description}</div>
                <div className="text-xs text-gray-400">Submitted: {p.submittedAt}</div>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                p.status === "approved" ? "bg-green-100 text-green-700" :
                p.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                "bg-red-100 text-red-700"
              }`}>{p.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
