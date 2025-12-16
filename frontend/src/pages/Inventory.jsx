import React, { useState, useEffect, useMemo } from 'react';

export default function Inventory() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  // sample initial data
  useEffect(() => {
    if (rows.length === 0) {
      setRows([
        { id: 1, vehicle_name: 'Truck A', veh_no: 'MH12AB1234', driver_name: 'Ravi Kumar', driver_no: '9876543210', product: 'Red Widget', sku: 'SKU-RED-001', loc_name: 'LOC-A1' },
        { id: 2, vehicle_name: 'Truck B', veh_no: 'MH12CD5678', driver_name: 'Kiran Kumar', driver_no: '9123456780', product: 'Blue Widget', sku: 'SKU-BLU-002', loc_name: 'LOC-A2' },
        { id: 3, vehicle_name: 'Van 1', veh_no: 'MH12EF9012', driver_name: 'Amit ', driver_no: '9988776655', product: 'Green Widget', sku: 'SKU-GRN-003', loc_name: 'LOC-B1' }
      ]);
    }
  }, []);

  // No backend fetch here (api.request is not available). Use seeded sample data and a client-side search.

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => {
      return (
        (r.product || '').toLowerCase().includes(q) ||
        (r.sku || '').toLowerCase().includes(q) ||
        (r.veh_no || '').toLowerCase().includes(q) ||
        (r.vehicle_name || '').toLowerCase().includes(q) ||
        (r.driver_name || '').toLowerCase().includes(q) ||
        (r.loc_name || '').toLowerCase().includes(q)
      );
    });
  }, [rows, query]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Inventory</h1>

      <div className="mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search product, sku, vehicle, driver, location..."
          className="w-full border rounded px-3 py-2"
        />
      </div>

      {error && <div className="text-red-600 mb-4">{error}</div>}

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left border-b bg-gray-50">
              <th className="py-2 px-3">Vehicle Name</th>
              <th className="py-2 px-3">Veh No</th>
              <th className="py-2 px-3">Driver Name</th>
              <th className="py-2 px-3">Driver No</th>
              <th className="py-2 px-3">Product</th>
              <th className="py-2 px-3">SKU</th>
              <th className="py-2 px-3">Location</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((r) => (
              <tr key={r.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-3">{r.vehicle_name}</td>
                <td className="py-2 px-3">{r.veh_no}</td>
                <td className="py-2 px-3">{r.driver_name}</td>
                <td className="py-2 px-3">{r.driver_no}</td>
                <td className="py-2 px-3">{r.product}</td>
                <td className="py-2 px-3">{r.sku}</td>
                <td className="py-2 px-3">{r.loc_name}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="py-4 text-center text-gray-500">No inventory rows</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
