import { useState } from 'react';
import { useData } from '../context/useData';
import { formatCurrency, formatDate, formatPercent } from '../utils/format';

export default function Campaigns() {
  const { campaigns, contacts } = useData();
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const totalSpend = campaigns.reduce((s, c) => s + c.cost, 0);
  const totalConversions = campaigns.reduce((s, c) => s + c.conversions, 0);
  const avgRoi = campaigns.length ? campaigns.reduce((s, c) => s + c.roi, 0) / campaigns.length : 0;

  function tagKeyForCampaign(name) {
    if (name.includes('7 Levels')) return 'event:7levels';
    if (name.includes('Harbor Village')) return 'event:harborvillage';
    if (name.includes('Workshop')) return 'event:workshop';
    return null;
  }

  const drilldownContacts = selectedCampaign
    ? contacts.filter((c) => c.tags.includes(tagKeyForCampaign(selectedCampaign.name)))
    : [];

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-4">
      <h2 className="font-display text-2xl sm:text-3xl font-bold">Campaigns</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Stat label="Total Campaign Spend" value={formatCurrency(totalSpend)} />
        <Stat label="Total Conversions" value={totalConversions} />
        <Stat label="Avg ROI" value={formatPercent(avgRoi)} />
      </div>

      <div className="table-scroll bg-white border border-black/10 rounded-lg">
        <table className="w-full text-sm min-w-[700px]">
          <thead className="bg-brand-black text-white">
            <tr>
              <th className="p-3 text-left">Campaign Name</th>
              <th className="p-3 text-left">Start Date</th>
              <th className="p-3 text-left">Cost</th>
              <th className="p-3 text-left">Registrations</th>
              <th className="p-3 text-left">Conversions</th>
              <th className="p-3 text-left">ROI</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c, i) => (
              <tr
                key={c.id}
                onClick={() => setSelectedCampaign(c)}
                className={`border-b border-black/5 cursor-pointer hover:bg-brand-aqua/10 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
              >
                <td className="p-3 font-semibold">{c.name}</td>
                <td className="p-3">{formatDate(c.start_date)}</td>
                <td className="p-3">{formatCurrency(c.cost)}</td>
                <td className="p-3">{c.registrations}</td>
                <td className="p-3">{c.conversions}</td>
                <td className="p-3 text-brand-green font-semibold">{formatPercent(c.roi)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedCampaign && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCampaign(null)}
        >
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl font-bold mb-2">{selectedCampaign.name}</h3>
            <p className="text-sm text-gray-600 mb-4">
              {formatDate(selectedCampaign.start_date)} – {formatDate(selectedCampaign.end_date)} &middot; Status: {selectedCampaign.status}
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
              <p><span className="font-semibold">Cost:</span> {formatCurrency(selectedCampaign.cost)}</p>
              <p><span className="font-semibold">Registrations:</span> {selectedCampaign.registrations}</p>
              <p><span className="font-semibold">Attendees:</span> {selectedCampaign.attendees}</p>
              <p><span className="font-semibold">No-Shows:</span> {selectedCampaign.no_shows}</p>
              <p><span className="font-semibold">Conversions:</span> {selectedCampaign.conversions}</p>
              <p><span className="font-semibold">ROI:</span> {formatPercent(selectedCampaign.roi)}</p>
            </div>
            <h4 className="font-display font-bold mb-2">Conversion Path Contacts</h4>
            {drilldownContacts.length === 0 ? (
              <p className="text-sm text-gray-500">No tagged contacts found for this campaign.</p>
            ) : (
              <ul className="flex flex-col gap-1 text-sm">
                {drilldownContacts.map((c) => (
                  <li key={c.id} className="flex justify-between border-b border-black/5 pb-1">
                    <span>{c.name}</span>
                    <span className="text-gray-500">{c.pipeline_stage}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex justify-end mt-4">
              <button onClick={() => setSelectedCampaign(null)} className="px-4 py-2 rounded font-semibold border border-black/20 hover:bg-gray-100">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="bg-white border border-black/10 rounded-lg p-4">
      <p className="text-xs font-semibold uppercase text-gray-500">{label}</p>
      <p className="font-display text-2xl font-bold text-brand-pink">{value}</p>
    </div>
  );
}
