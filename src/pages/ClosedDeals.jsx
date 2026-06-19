import { useMemo, useState } from 'react';
import { Plus, ArrowUpDown } from 'lucide-react';
import { useData } from '../context/useData';
import { formatCurrency, formatDate, formatPercent } from '../utils/format';
import { AGENTS } from '../data/sampleData';

const COLUMNS = [
  { key: 'address', label: 'Address' },
  { key: 'close_date', label: 'Close Date' },
  { key: 'sale_price', label: 'Sale Price' },
  { key: 'gci', label: 'GCI' },
  { key: 'referral_source', label: 'Referral Source' },
  { key: 'listing_agent', label: 'Agent' },
];

const EMPTY_DEAL = {
  address: '',
  close_date: '',
  sale_price: '',
  gci: '',
  buyer_name: '',
  seller_name: '',
  listing_agent: AGENTS[0],
  referral_source: 'Direct',
  tara_commission: '',
  agent_commission: '',
  broker_commission: '',
  notes: '',
};

export default function ClosedDeals() {
  const { closedDeals, addClosedDeal } = useData();
  const [sortKey, setSortKey] = useState('close_date');
  const [sortDir, setSortDir] = useState('desc');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_DEAL);

  const sorted = useMemo(() => {
    const arr = [...closedDeals];
    arr.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number') return sortDir === 'asc' ? av - bv : bv - av;
      return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return arr;
  }, [closedDeals, sortKey, sortDir]);

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  }

  const now = new Date('2026-06-19T00:00:00');
  const thisMonth = closedDeals.filter((d) => {
    const dt = new Date(d.close_date + 'T00:00:00');
    return dt.getFullYear() === now.getFullYear() && dt.getMonth() === now.getMonth();
  });
  const avgDealSize = closedDeals.length ? closedDeals.reduce((s, d) => s + d.sale_price, 0) / closedDeals.length : 0;
  const totalGci = closedDeals.reduce((s, d) => s + d.gci, 0);
  const referralCount = closedDeals.filter((d) => d.referral_source !== 'Direct').length;
  const pctReferral = closedDeals.length ? (referralCount / closedDeals.length) * 100 : 0;

  function handleSubmit(e) {
    e.preventDefault();
    addClosedDeal({
      id: `D${Date.now()}`,
      ...form,
      sale_price: Number(form.sale_price) || 0,
      gci: Number(form.gci) || 0,
      tara_commission: Number(form.tara_commission) || 0,
      agent_commission: Number(form.agent_commission) || 0,
      broker_commission: Number(form.broker_commission) || 0,
    });
    setForm(EMPTY_DEAL);
    setShowForm(false);
  }

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-bold">Closed Deals</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-1.5 px-3 py-2 rounded font-semibold text-sm bg-brand-pink text-white hover:opacity-90"
        >
          <Plus size={16} aria-hidden="true" />
          Add New Deal
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Total Closed This Month" value={thisMonth.length} />
        <Stat label="Avg Deal Size" value={formatCurrency(avgDealSize)} />
        <Stat label="Total GCI" value={formatCurrency(totalGci)} />
        <Stat label="% From Referrals" value={formatPercent(pctReferral)} />
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-black/10 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Field label="Address" value={form.address} onChange={(v) => setForm({ ...form, address: v })} required />
          <Field label="Close Date" type="date" value={form.close_date} onChange={(v) => setForm({ ...form, close_date: v })} required />
          <Field label="Sale Price" type="number" value={form.sale_price} onChange={(v) => setForm({ ...form, sale_price: v })} required />
          <Field label="GCI" type="number" value={form.gci} onChange={(v) => setForm({ ...form, gci: v })} required />
          <Field label="Buyer Name" value={form.buyer_name} onChange={(v) => setForm({ ...form, buyer_name: v })} />
          <Field label="Seller Name" value={form.seller_name} onChange={(v) => setForm({ ...form, seller_name: v })} />
          <Field label="Referral Source" value={form.referral_source} onChange={(v) => setForm({ ...form, referral_source: v })} />
          <Field label="Tara's Commission" type="number" value={form.tara_commission} onChange={(v) => setForm({ ...form, tara_commission: v })} />
          <Field label="Agent Commission" type="number" value={form.agent_commission} onChange={(v) => setForm({ ...form, agent_commission: v })} />
          <Field label="Broker Commission" type="number" value={form.broker_commission} onChange={(v) => setForm({ ...form, broker_commission: v })} />
          <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded font-semibold border border-black/20 hover:bg-gray-100">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded font-semibold bg-brand-green text-white hover:opacity-90">
              Save Deal
            </button>
          </div>
        </form>
      )}

      <div className="table-scroll bg-white border border-black/10 rounded-lg">
        <table className="w-full text-sm min-w-[800px]">
          <thead className="bg-brand-black text-white">
            <tr>
              {COLUMNS.map((col) => (
                <th key={col.key} className="p-3 text-left">
                  <button onClick={() => handleSort(col.key)} className="flex items-center gap-1 font-semibold">
                    {col.label}
                    <ArrowUpDown size={12} aria-hidden="true" />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((d, i) => (
              <tr key={d.id} className={`border-b border-black/5 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}>
                <td className="p-3 font-semibold">{d.address}</td>
                <td className="p-3">{formatDate(d.close_date)}</td>
                <td className="p-3">{formatCurrency(d.sale_price)}</td>
                <td className="p-3 text-brand-green font-semibold">{formatCurrency(d.gci)}</td>
                <td className="p-3">{d.referral_source}</td>
                <td className="p-3">{d.listing_agent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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

function Field({ label, value, onChange, type = 'text', required = false }) {
  const id = `field-${label.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase text-gray-500 mb-1">{label}</label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua"
      />
    </div>
  );
}
