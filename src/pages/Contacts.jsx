import { useMemo, useRef, useState } from 'react';
import { Search, Upload, Download, Tag } from 'lucide-react';
import { useData } from '../context/useData';
import { AGENTS, STAGE_LABELS } from '../data/sampleData';
import { formatCurrency, formatDate } from '../utils/format';
import ContactModal from '../components/ContactModal';
import { parseContactsCsv, exportContactsCsv } from '../utils/csv';

const SEGMENTS = ['buyer', 'seller', 'agent', 'past_client'];

export default function Contacts() {
  const { contacts, updateContact, addContacts, bulkUpdateContacts } = useData();
  const [search, setSearch] = useState('');
  const [segmentFilter, setSegmentFilter] = useState('all');
  const [agentFilter, setAgentFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [selected, setSelected] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [importMsg, setImportMsg] = useState('');
  const fileInputRef = useRef(null);

  const allStages = useMemo(() => {
    const set = new Set(contacts.map((c) => c.pipeline_stage).filter(Boolean));
    return Array.from(set);
  }, [contacts]);

  const filtered = useMemo(() => {
    return contacts.filter((c) => {
      const matchesSearch =
        !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search) ||
        c.email.toLowerCase().includes(search.toLowerCase());
      const matchesSegment = segmentFilter === 'all' || c.segment === segmentFilter;
      const matchesAgent = agentFilter === 'all' || c.assigned_agent === agentFilter;
      const matchesStage = stageFilter === 'all' || c.pipeline_stage === stageFilter;
      return matchesSearch && matchesSegment && matchesAgent && matchesStage;
    });
  }, [contacts, search, segmentFilter, agentFilter, stageFilter]);

  function toggleSelect(id) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  }

  function toggleSelectAll() {
    setSelected((prev) => (prev.length === filtered.length ? [] : filtered.map((c) => c.id)));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    parseContactsCsv(file, (newContacts) => {
      addContacts(newContacts);
      setImportMsg(`Imported ${newContacts.length} contact(s).`);
      setTimeout(() => setImportMsg(''), 4000);
    });
    e.target.value = '';
  }

  function handleBulkAgent(agent) {
    if (!agent || selected.length === 0) return;
    bulkUpdateContacts(selected, { assigned_agent: agent });
    setSelected([]);
  }

  function handleBulkSegment(segment) {
    if (!segment || selected.length === 0) return;
    bulkUpdateContacts(selected, { segment });
    setSelected([]);
  }

  function handleBulkTag() {
    const tag = window.prompt('Enter tag to apply to selected contacts:');
    if (!tag || selected.length === 0) return;
    selected.forEach((id) => {
      const c = contacts.find((x) => x.id === id);
      if (c && !c.tags.includes(tag)) {
        updateContact(id, { tags: [...c.tags, tag] });
      }
    });
    setSelected([]);
  }

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-bold">Contacts</h2>
        <div className="flex gap-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1.5 px-3 py-2 rounded font-semibold text-sm bg-brand-pink text-white hover:opacity-90"
          >
            <Upload size={16} aria-hidden="true" />
            Import CSV
          </button>
          <input ref={fileInputRef} type="file" accept=".csv" className="hidden" onChange={handleFileChange} aria-label="Import contacts CSV file" />
          <button
            onClick={() => exportContactsCsv(filtered)}
            className="flex items-center gap-1.5 px-3 py-2 rounded font-semibold text-sm border border-black/20 hover:bg-gray-100"
          >
            <Download size={16} aria-hidden="true" />
            Export CSV
          </button>
        </div>
      </div>

      {importMsg && (
        <p className="text-sm font-semibold text-brand-green bg-brand-aqua/10 border border-brand-aqua/40 rounded px-3 py-2" role="status">
          {importMsg}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <label htmlFor="contact-search" className="sr-only">Search contacts</label>
          <input
            id="contact-search"
            type="text"
            placeholder="Search by name, phone, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-black/20 rounded focus:outline-none focus:ring-2 focus:ring-brand-aqua"
          />
        </div>

        <label htmlFor="filter-segment" className="sr-only">Filter by segment</label>
        <select id="filter-segment" value={segmentFilter} onChange={(e) => setSegmentFilter(e.target.value)} className="border border-black/20 rounded px-3 py-2 text-sm">
          <option value="all">All Segments</option>
          {SEGMENTS.map((s) => (
            <option key={s} value={s}>{s.replace('_', ' ')}</option>
          ))}
        </select>

        <label htmlFor="filter-agent" className="sr-only">Filter by agent</label>
        <select id="filter-agent" value={agentFilter} onChange={(e) => setAgentFilter(e.target.value)} className="border border-black/20 rounded px-3 py-2 text-sm">
          <option value="all">All Agents</option>
          {AGENTS.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>

        <label htmlFor="filter-stage" className="sr-only">Filter by pipeline stage</label>
        <select id="filter-stage" value={stageFilter} onChange={(e) => setStageFilter(e.target.value)} className="border border-black/20 rounded px-3 py-2 text-sm">
          <option value="all">All Stages</option>
          {allStages.map((s) => (
            <option key={s} value={s}>{STAGE_LABELS[s] || s}</option>
          ))}
        </select>
      </div>

      {selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded px-3 py-2">
          <span className="text-sm font-semibold">{selected.length} selected</span>
          <button onClick={handleBulkTag} className="flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded border border-black/20 hover:bg-white">
            <Tag size={14} /> Assign Tag
          </button>
          <select onChange={(e) => handleBulkAgent(e.target.value)} defaultValue="" className="text-sm border border-black/20 rounded px-2 py-1">
            <option value="" disabled>
              Assign Agent
            </option>
            {AGENTS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
          <select onChange={(e) => handleBulkSegment(e.target.value)} defaultValue="" className="text-sm border border-black/20 rounded px-2 py-1">
            <option value="" disabled>
              Move to Segment
            </option>
            {SEGMENTS.map((s) => (
              <option key={s} value={s}>{s.replace('_', ' ')}</option>
            ))}
          </select>
        </div>
      )}

      <div className="table-scroll bg-white border border-black/10 rounded-lg">
        <table className="w-full text-sm min-w-[800px]">
          <thead className="bg-brand-black text-white">
            <tr>
              <th className="p-3 text-left">
                <input
                  type="checkbox"
                  checked={selected.length === filtered.length && filtered.length > 0}
                  onChange={toggleSelectAll}
                  aria-label="Select all contacts"
                />
              </th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Segment</th>
              <th className="p-3 text-left">Stage</th>
              <th className="p-3 text-left">Deal Value</th>
              <th className="p-3 text-left">Agent</th>
              <th className="p-3 text-left">Last Interaction</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-gray-500">
                  No contacts match your filters.
                </td>
              </tr>
            ) : (
              filtered.map((c, i) => (
                <tr
                  key={c.id}
                  className={`border-b border-black/5 hover:bg-gray-50 cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
                  onClick={() => setEditingContact(c)}
                >
                  <td className="p-3" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={selected.includes(c.id)} onChange={() => toggleSelect(c.id)} aria-label={`Select ${c.name}`} />
                  </td>
                  <td className="p-3 font-semibold">{c.name}</td>
                  <td className="p-3 capitalize">{c.segment.replace('_', ' ')}</td>
                  <td className="p-3">{c.pipeline_stage ? STAGE_LABELS[c.pipeline_stage] || c.pipeline_stage : '—'}</td>
                  <td className="p-3 text-brand-green font-semibold">{formatCurrency(c.deal_value)}</td>
                  <td className="p-3">{c.assigned_agent}</td>
                  <td className="p-3 text-gray-500">{formatDate(c.last_interaction)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editingContact && (
        <ContactModal
          contact={editingContact}
          onClose={() => setEditingContact(null)}
          onSave={(updated) => updateContact(updated.id, updated)}
        />
      )}
    </div>
  );
}
