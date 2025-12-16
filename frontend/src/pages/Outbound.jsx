import React, { useState, useMemo } from 'react';

export default function Outbound() {
  const [showPO, setShowPO] = useState(false);
  const [query, setQuery] = useState('');

  // sample purchase order items
  const samplePO = [
    { id: 1, product: 'Red Widget', sku: 'SKU-RED-001', created_at: '2025-12-01T10:15:00Z', quantity: 12, loc: 'LOC-A1' },
    { id: 2, product: 'Blue Widget', sku: 'SKU-BLU-002', created_at: '2025-12-02T11:20:00Z', quantity: 5, loc: 'LOC-A1' },
    { id: 3, product: 'Green Widget', sku: 'SKU-GRN-003', created_at: '2025-12-03T09:05:00Z', quantity: 20, loc: 'LOC-B1' }
  ];

  const filteredPO = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return samplePO;
    return samplePO.filter((r) => (
      (r.product || '').toLowerCase().includes(q) ||
      (r.sku || '').toLowerCase().includes(q) ||
      (r.loc || '').toLowerCase().includes(q)
    ));
  }, [samplePO, query]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Outbound</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1 bg-white p-4 rounded shadow">
          <h2 className="font-medium mb-3">Actions</h2>
          <button onClick={() => setShowPO(true)} className="w-full bg-indigo-600 text-white py-2 rounded mb-2">Purchase Orders</button>
          <button onClick={() => setShowPO(false)} className="w-full bg-gray-100 text-gray-800 py-2 rounded">Hide</button>
        </aside>

        <main className="md:col-span-3 bg-white p-4 rounded shadow">
          <h2 className="font-medium mb-3">{showPO ? 'Purchase Orders' : 'Select action'}</h2>

          {showPO ? (
            <div>
              <div className="mb-3">
                <input
                  placeholder="Search product, sku, location..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-left border-b bg-gray-50">
                      <th className="py-2 px-3">Product</th>
                      <th className="py-2 px-3">SKU</th>
                      <th className="py-2 px-3">Created At</th>
                      <th className="py-2 px-3">Quantity</th>
                      <th className="py-2 px-3">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPO.map((row) => (
                      <tr key={row.id} className="border-b hover:bg-gray-50">
                        <td className="py-2 px-3">{row.product}</td>
                        <td className="py-2 px-3">{row.sku}</td>
                        <td className="py-2 px-3">{new Date(row.created_at).toLocaleString()}</td>
                        <td className="py-2 px-3">{row.quantity}</td>
                        <td className="py-2 px-3">{row.loc}</td>
                      </tr>
                    ))}
                    {filteredPO.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-4 text-center text-gray-500">No purchase orders found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-sm text-gray-600">Choose an action from the left to view details.</div>
          )}
        </main>
      </div>
    </div>
  );
}
