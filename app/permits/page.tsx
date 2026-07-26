"use client";
import { useState } from "react";
import { getPermits, updatePermitStatus, getCitizen } from "@/lib/store";

type Filter = "all" | "pending" | "approved" | "rejected";

export default function PermitsPage() {
  const [permits, setPermits] = useState(getPermits());
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = filter === "all" ? permits : permits.filter(p => p.status === filter);

  function handleStatus(id: string, status: "approved" | "rejected") {
    updatePermitStatus(id, status);
    setPermits([...getPermits()]);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Permits</h1>

      <div className="mt-4 flex gap-2">
        {(["all", "pending", "approved", "rejected"] as Filter[]).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            filter === f ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {filtered.map(p => {
          const citizen = getCitizen(p.citizenId);
          return (
            <div key={p.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium">{p.type.charAt(0).toUpperCase() + p.type.slice(1)} Permit</div>
                  <div className="text-sm text-gray-500">{p.description}</div>
                  <div className="mt-1 text-xs text-gray-400">
                    Citizen: {citizen?.fullName ?? "Unknown"} &middot; Submitted: {p.submittedAt}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    p.status === "approved" ? "bg-green-100 text-green-700" :
                    p.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  }`}>{p.status}</span>
                  {p.status === "pending" && (
                    <div className="flex gap-1">
                      <button onClick={() => handleStatus(p.id, "approved")} className="rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-700 hover:bg-green-200">Approve</button>
                      <button onClick={() => handleStatus(p.id, "rejected")} className="rounded bg-red-100 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-200">Reject</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
