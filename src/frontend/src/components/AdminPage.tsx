import { useCallback, useEffect, useState } from "react";
import type { LeadDTO } from "../backend.d";
import { useActor } from "../hooks/useActor";

const CORRECT_PIN = "mahara2026";

function downloadCSV(leads: LeadDTO[]) {
  const headers = ["#", "Parent Name", "Child's Age", "Phone", "Submitted At"];
  const rows = leads.map((l, i) => [
    String(i + 1),
    l.name,
    l.age,
    l.phone,
    new Date(Number(l.timestamp) / 1_000_000).toLocaleString(),
  ]);
  const csv = [headers, ...rows]
    .map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mahara-leads.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminPage() {
  const { actor, isFetching } = useActor();
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [leads, setLeads] = useState<LeadDTO[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchLeads = useCallback(async () => {
    if (!actor) return;
    setLoading(true);
    try {
      const data = await actor.getLeads();
      setLeads(data);
    } catch {
      // silently fail
    }
    setLoading(false);
  }, [actor]);

  useEffect(() => {
    if (unlocked && actor && !isFetching) {
      fetchLeads();
    }
  }, [unlocked, actor, isFetching, fetchLeads]);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === CORRECT_PIN) {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
          <div className="text-center mb-6">
            <div className="text-4xl mb-3">🔒</div>
            <h1 className="text-2xl font-bold text-gray-800">Admin Access</h1>
            <p className="text-gray-500 text-sm mt-1">Enter PIN to continue</p>
          </div>
          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00B4A6]"
              data-ocid="admin.input"
            />
            {pinError && (
              <p
                className="text-red-500 text-sm text-center"
                data-ocid="admin.error_state"
              >
                Incorrect PIN. Please try again.
              </p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold text-white bg-[#00B4A6] hover:bg-[#009a8e] transition-colors"
              data-ocid="admin.submit_button"
            >
              Unlock
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Lead Dashboard</h1>
          <p className="text-gray-500 text-sm">Mahara Summer Camp 2026</p>
        </div>
        <a
          href="/"
          className="text-sm text-[#00B4A6] hover:underline"
          data-ocid="admin.link"
        >
          ← Back to site
        </a>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="bg-white rounded-xl px-6 py-4 shadow-sm border">
            <p className="text-gray-500 text-sm">Total Leads</p>
            <p
              className="text-3xl font-bold text-[#00B4A6]"
              data-ocid="admin.panel"
            >
              {leads.length}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={fetchLeads}
              disabled={loading}
              className="px-5 py-2 rounded-xl font-semibold text-white bg-[#00B4A6] hover:bg-[#009a8e] transition-colors disabled:opacity-60"
              data-ocid="admin.secondary_button"
            >
              {loading ? "Refreshing..." : "🔄 Refresh"}
            </button>
            <button
              type="button"
              onClick={() => downloadCSV(leads)}
              disabled={leads.length === 0}
              className="px-5 py-2 rounded-xl font-semibold text-gray-900 bg-[#C8E600] hover:bg-[#b5d000] transition-colors disabled:opacity-60"
              data-ocid="admin.primary_button"
            >
              📥 Download CSV
            </button>
          </div>
        </div>

        {loading ? (
          <div
            className="text-center py-16 text-gray-400"
            data-ocid="admin.loading_state"
          >
            Loading leads...
          </div>
        ) : leads.length === 0 ? (
          <div
            className="text-center py-16 bg-white rounded-2xl border"
            data-ocid="admin.empty_state"
          >
            <div className="text-4xl mb-3">📭</div>
            <p className="text-gray-500">
              No leads yet. Check back after forms are submitted.
            </p>
          </div>
        ) : (
          <div
            className="bg-white rounded-2xl shadow-sm border overflow-hidden"
            data-ocid="admin.table"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    {[
                      "#",
                      "Parent Name",
                      "Child's Age",
                      "Phone",
                      "Submitted At",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left font-semibold text-gray-600"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead, i) => (
                    <tr
                      key={String(lead.id)}
                      className="border-b last:border-0 hover:bg-gray-50"
                      data-ocid={`admin.row.item.${i + 1}`}
                    >
                      <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">
                        {lead.name}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {lead.age} yrs
                      </td>
                      <td className="px-4 py-3 text-gray-600">{lead.phone}</td>
                      <td className="px-4 py-3 text-gray-400">
                        {new Date(
                          Number(lead.timestamp) / 1_000_000,
                        ).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
