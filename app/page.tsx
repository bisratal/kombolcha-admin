"use client";
import { getCitizens, getPermits } from "@/lib/store";

export default function Dashboard() {
  const citizens = getCitizens();
  const permits = getPermits();
  const pending = permits.filter(p => p.status === "pending").length;
  const approved = permits.filter(p => p.status === "approved").length;
  const rejected = permits.filter(p => p.status === "rejected").length;

  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-sm text-gray-500">Total Citizens</div>
          <div className="mt-1 text-3xl font-bold text-green-600">{citizens.length}</div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-sm text-gray-500">Pending Permits</div>
          <div className="mt-1 text-3xl font-bold text-yellow-500">{pending}</div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-sm text-gray-500">Approved</div>
          <div className="mt-1 text-3xl font-bold text-green-500">{approved}</div>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="text-sm text-gray-500">Rejected</div>
          <div className="mt-1 text-3xl font-bold text-red-500">{rejected}</div>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-lg font-semibold">Recent Permits</h2>
        <div className="mt-4 space-y-3">
          {permits.slice(0, 5).map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div>
                <div className="font-medium">{p.type.charAt(0).toUpperCase() + p.type.slice(1)} Permit</div>
                <div className="text-sm text-gray-500">{p.description}</div>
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
