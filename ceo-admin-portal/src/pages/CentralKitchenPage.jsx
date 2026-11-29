import React, { useState } from 'react';
import ExecutiveLayout from '../components/ExecutiveLayout.jsx';
import { usePortal } from '../context/PortalContext.jsx';

export default function CentralKitchenPage() {
  const { kitchen, updateKitchen } = usePortal();
  const [buffer, setBuffer] = useState(kitchen.emergencyBufferPct);
  const [autoReorder, setAutoReorder] = useState(kitchen.autoReorderEnabled);
  const [facilityName, setFacilityName] = useState(kitchen.facilityName);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateKitchen({
      facilityName,
      emergencyBufferPct: Number(buffer),
      autoReorderEnabled: autoReorder,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <ExecutiveLayout breadcrumb="Central Kitchen Settings (Stock-Only)">
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded bg-tertiary-container text-on-tertiary-container text-[11px] font-bold uppercase">
                Stock-Only Facility
              </span>
              <span className="text-xs font-mono text-on-surface-variant">{kitchen.facilityCode}</span>
            </div>
            <h1 className="text-2xl font-bold text-on-surface">Central Kitchen Administration</h1>
            <p className="text-sm text-on-surface-variant">
              Commissary raw stock custody, cold-storage telemetry, and synchronized branch dispatch windows (POS &amp; customer dining disabled by architecture)
            </p>
          </div>
          <div className="flex gap-3 text-xs">
            <div className="px-3.5 py-2 rounded-xl bg-blue-50 text-blue-900 font-semibold tabular-nums">
              Chiller: {kitchen.coldStorageTempC}°C
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-indigo-50 text-indigo-900 font-semibold tabular-nums">
              Freezer: {kitchen.freezerTempC}°C
            </div>
          </div>
        </div>

        {saved && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold">
            Central Kitchen operational parameters updated successfully.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Facility Settings Form */}
          <form onSubmit={handleSave} className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-base font-bold">Facility Information &amp; Operational Parameters</h2>
            <div className="space-y-4">
              <div>
                <label htmlFor="ck-name" className="block text-xs font-semibold mb-1">
                  Facility Designation
                </label>
                <input
                  id="ck-name"
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1 text-on-surface-variant">
                    Operational Classification (Immutable)
                  </label>
                  <input
                    disabled
                    value={kitchen.mode}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-slate-100 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label htmlFor="ck-buffer" className="block text-xs font-semibold mb-1">
                    Emergency Safety Stock Buffer (%)
                  </label>
                  <input
                    id="ck-buffer"
                    type="number"
                    min="5"
                    max="50"
                    value={buffer}
                    onChange={(e) => setBuffer(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm tabular-nums"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-sm font-medium pt-1">
                <input
                  type="checkbox"
                  checked={autoReorder}
                  onChange={(e) => setAutoReorder(e.target.checked)}
                  className="w-4 h-4"
                />
                Enable Automated Supplier Purchase Requisitions on Par Deficit
              </label>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h3 className="text-sm font-bold mb-3">Synchronized Fleet Dispatch Windows</h3>
              <div className="space-y-2">
                {kitchen.dispatchWindows.map((win) => (
                  <div
                    key={win.id}
                    className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-on-surface">{win.label}</span>
                      <span className="ml-2 text-on-surface-variant tabular-nums">{win.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="tabular-nums font-semibold">{win.trucks} Refrigerated Trucks</span>
                      <span className="px-2 py-0.5 rounded bg-white font-semibold text-primary">{win.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-container"
              >
                Save Central Kitchen Settings
              </button>
            </div>
          </form>

          {/* Critical Depletion Alerts */}
          <section className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Critical Depletion Alerts</h2>
              <span className="px-2 py-0.5 rounded bg-error-container text-on-error-container text-xs font-bold">
                {kitchen.depletionAlerts.length} Active
              </span>
            </div>
            <div className="space-y-3">
              {kitchen.depletionAlerts.map((al) => (
                <div key={al.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-mono text-on-surface-variant">{al.sku}</span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${
                        al.severity === 'Critical'
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {al.severity}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-on-surface">{al.item}</div>
                  <div className="text-xs text-on-surface-variant mt-1 tabular-nums">
                    On Hand: <b className="text-error">{al.onHand}</b> • Par Minimum: <b>{al.par}</b>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </ExecutiveLayout>
  );
}
