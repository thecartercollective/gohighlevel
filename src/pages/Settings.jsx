import { useState } from 'react';
import { useData } from '../context/useData';
import { exportContactsCsv } from '../utils/csv';

export default function Settings() {
  const { userName, setUserName, contacts, resetAllData } = useData();
  const [nameInput, setNameInput] = useState(userName);
  const [confirmClear, setConfirmClear] = useState(false);

  function handleSaveName(e) {
    e.preventDefault();
    setUserName(nameInput.trim() || 'Tara Carter');
  }

  function handleExportAll() {
    exportContactsCsv(contacts);
  }

  function handleClear() {
    resetAllData();
    setConfirmClear(false);
    setNameInput('Tara Carter');
  }

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-6 max-w-xl">
      <h2 className="font-display text-2xl sm:text-3xl font-bold">Settings</h2>

      <section className="bg-white border border-black/10 rounded-lg p-4">
        <h3 className="font-display text-lg font-bold mb-3">User Profile</h3>
        <form onSubmit={handleSaveName} className="flex flex-col gap-3">
          <label htmlFor="settings-username" className="text-xs font-semibold uppercase text-gray-500">
            Display Name
          </label>
          <input
            id="settings-username"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua"
          />
          <button type="submit" className="self-start px-4 py-2 rounded font-semibold bg-brand-pink text-white hover:opacity-90">
            Save Name
          </button>
        </form>
      </section>

      <section className="bg-white border border-black/10 rounded-lg p-4">
        <h3 className="font-display text-lg font-bold mb-3">Data Import / Export</h3>
        <p className="text-sm text-gray-600 mb-3">Export all contact data as a CSV file, or use the Import CSV button on the Contacts page to bring in new records.</p>
        <button onClick={handleExportAll} className="px-4 py-2 rounded font-semibold border border-black/20 hover:bg-gray-100">
          Export All Contacts
        </button>
      </section>

      <section className="bg-white border border-brand-pink rounded-lg p-4">
        <h3 className="font-display text-lg font-bold mb-3 text-brand-pink">Danger Zone</h3>
        <p className="text-sm text-gray-600 mb-3">
          This will permanently erase all contacts, closed deals, and campaign data stored in this browser, restoring the original sample data set.
        </p>
        {!confirmClear ? (
          <button onClick={() => setConfirmClear(true)} className="px-4 py-2 rounded font-semibold bg-brand-pink text-white hover:opacity-90">
            Clear All Data
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold">Are you sure? This cannot be undone.</span>
            <button onClick={handleClear} className="px-3 py-2 rounded font-semibold bg-brand-pink text-white hover:opacity-90">
              Yes, Clear Data
            </button>
            <button onClick={() => setConfirmClear(false)} className="px-3 py-2 rounded font-semibold border border-black/20 hover:bg-gray-100">
              Cancel
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
