import React, { useState, useMemo } from 'react';

export default function Inbound() {
  const [tab, setTab] = useState('gate'); // 'gate' | 'shipments'

  const [vehicles, setVehicles] = useState([
    { id: 1, no: 'MH12AB1234', name: 'Truck A', driver: 'Ravi' },
    { id: 2, no: 'MH12CD5678', name: 'Truck B', driver: 'Raju' },
  ]);

  const [invoices, setInvoices] = useState([]);
  const [items, setItems] = useState([]);
  const [itemForm, setItemForm] = useState({ sku: '', productName: '', qty: '', price: '' });

  // mapping invoiceId -> vehicleId
  const [assignments, setAssignments] = useState({});

  const createInvoice = () => {
    if (!items.length) return;
    const inv = {
      id: Date.now(),
      created_at: new Date().toISOString(),
      items: items.map((it, idx) => ({ ...it, id: Date.now() + idx })),
    };
    setInvoices((p) => [inv, ...p]);
    setItems([]);
  };

  const addItem = (e) => {
    e && e.preventDefault();
    setItems((it) => [
      ...it,
      { id: Date.now(), sku: itemForm.sku, productName: itemForm.productName, qty: Number(itemForm.qty || 0), price: Number(itemForm.price || 0) },
    ]);
    setItemForm({ sku: '', productName: '', qty: '', price: '' });
  };

  const addVehicle = (veh) => {
    setVehicles((v) => [...v, { ...veh, id: Date.now() }]);
  };

  const assignVehicleToInvoice = (invoiceId, vehicleId) => {
    setAssignments((a) => ({ ...a, [invoiceId]: vehicleId }));
  };

  const unassignVehicle = (invoiceId) => {
    setAssignments((a) => {
      const copy = { ...a };
      delete copy[invoiceId];
      return copy;
    });
  };

  const selectedInvoiceIdForGate = useState(null);
  const [selectedInvoiceForGate, setSelectedInvoiceForGate] = selectedInvoiceIdForGate;

  const invoiceOptions = useMemo(() => invoices.map((inv) => ({ id: inv.id, label: `#${inv.id} — ${new Date(inv.created_at).toLocaleString()}` })), [invoices]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Inbound</h1>

      <div className="flex gap-3 mb-4">
        <button onClick={() => setTab('gate')} className={`px-4 py-2 rounded ${tab === 'gate' ? 'bg-indigo-600 text-white' : 'bg-white border'}`}>Gate In</button>
        <button onClick={() => setTab('shipments')} className={`px-4 py-2 rounded ${tab === 'shipments' ? 'bg-indigo-600 text-white' : 'bg-white border'}`}>Shipments</button>
      </div>

      {tab === 'gate' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="bg-white p-4 rounded shadow">
            <h2 className="font-medium mb-2">Gate In (assign vehicle to invoice)</h2>

            <div className="mb-3">
              <label className="block text-sm mb-1">Select Invoice</label>
              <select value={selectedInvoiceForGate || ''} onChange={(e) => setSelectedInvoiceForGate(e.target.value ? Number(e.target.value) : null)} className="w-full border rounded px-2 py-1">
                <option value="">-- choose invoice --</option>
                {invoiceOptions.map((o) => (
                  <option key={o.id} value={o.id}>{o.label}</option>
                ))}
              </select>
            </div>

            <div>
              <h3 className="font-medium mb-2">Available Vehicles</h3>
              {vehicles.length === 0 && <div className="text-gray-500">No vehicles added</div>}
              <ul className="space-y-2">
                {vehicles.map((v) => (
                  <li key={v.id} className="p-2 border rounded flex justify-between items-center">
                    <div>
                      <div className="font-medium">{v.no} — {v.name}</div>
                      <div className="text-xs text-gray-600">Driver: {v.driver}</div>
                    </div>
                    <div>
                      <button className="bg-indigo-600 text-white px-3 py-1 rounded" onClick={() => selectedInvoiceForGate ? assignVehicleToInvoice(selectedInvoiceForGate, v.id) : alert('Select an invoice first')}>Assign</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h4 className="font-medium">Assigned Vehicles</h4>
              <ul className="mt-2 space-y-2">
                {Object.keys(assignments).length === 0 && <li className="text-gray-500">No assignments</li>}
                {Object.entries(assignments).map(([invId, vehId]) => {
                  const inv = invoices.find(i => i.id === Number(invId));
                  const veh = vehicles.find(v => v.id === vehId);
                  return (
                    <li key={invId} className="p-2 border rounded flex justify-between items-center">
                      <div>
                        <div className="font-medium">Invoice #{inv?.id} — {inv ? new Date(inv.created_at).toLocaleString() : ''}</div>
                        <div className="text-xs text-gray-600">Vehicle: {veh?.no} — {veh?.name}</div>
                      </div>
                      <div>
                        <button className="text-sm text-red-600" onClick={() => unassignVehicle(Number(invId))}>Unassign</button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section className="bg-white p-4 rounded shadow md:col-span-2">
            <h2 className="font-medium mb-2">Create Invoice</h2>
            <form onSubmit={addItem} className="grid grid-cols-1 gap-2">
              <input placeholder="SKU" value={itemForm.sku} onChange={(e) => setItemForm({ ...itemForm, sku: e.target.value })} className="border px-2 py-1 rounded" />
              <input placeholder="Product name" value={itemForm.productName} onChange={(e) => setItemForm({ ...itemForm, productName: e.target.value })} className="border px-2 py-1 rounded" />
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="Quantity" value={itemForm.qty} onChange={(e) => setItemForm({ ...itemForm, qty: e.target.value })} className="border px-2 py-1 rounded" />
                <input placeholder="Price" value={itemForm.price} onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })} className="border px-2 py-1 rounded" />
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-indigo-600 text-white px-3 py-1 rounded">Add Item</button>
                <button type="button" onClick={createInvoice} className="bg-indigo-600 text-white px-3 py-1 rounded">Create Invoice</button>
              </div>
            </form>

            <div className="mt-4">
              <h4 className="font-medium">Current Items</h4>
              <ul className="mt-2 space-y-2 text-sm">
                {items.length === 0 && <li className="text-gray-500">No items</li>}
                {items.map((it) => (
                  <li key={it.id} className="p-2 border rounded flex justify-between">
                    <div>
                      <div className="font-medium">{it.productName}</div>
                      <div className="text-xs text-gray-600">SKU: {it.sku}</div>
                    </div>
                    <div className="text-sm">{it.qty} × {it.price}</div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}

      {tab === 'shipments' && (
        <section className="bg-white p-4 rounded shadow">
          <h2 className="font-medium mb-4">Invoices / Shipments</h2>

          {invoices.length === 0 && <div className="text-gray-500">No invoices</div>}

          {invoices.map((inv, idx) => (
            <div key={inv.id} className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <div className="font-medium">Invoice #{inv.id}</div>
                <div className="text-sm text-gray-600">{new Date(inv.created_at).toLocaleString()}</div>
              </div>

              <table className="w-full border-collapse">
                <thead>
                  <tr className="text-left border-b">
                    <th className="py-2">S.No</th>
                    <th className="py-2">Product Name</th>
                    <th className="py-2">Quantity</th>
                    <th className="py-2">Price</th>
                    <th className="py-2">SKU</th>
                    <th className="py-2">Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {inv.items.map((it, i) => (
                    <tr key={it.id} className="border-b">
                      <td className="py-2">{i + 1}</td>
                      <td className="py-2">{it.productName}</td>
                      <td className="py-2">{it.qty}</td>
                      <td className="py-2">{it.price}</td>
                      <td className="py-2">{it.sku}</td>
                      <td className="py-2">{new Date(inv.created_at).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
