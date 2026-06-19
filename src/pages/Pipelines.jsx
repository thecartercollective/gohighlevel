import { useMemo, useState } from 'react';
import { useData } from '../context/useData';
import { PIPELINE_STAGES, STAGE_LABELS } from '../data/sampleData';
import { formatCurrency, formatDate } from '../utils/format';
import ContactModal from '../components/ContactModal';

const PIPELINE_OPTIONS = [
  { value: 'event', label: 'Event Funnel' },
  { value: 'buyer', label: 'Buyer' },
  { value: 'seller', label: 'Seller' },
];

export default function Pipelines() {
  const { contacts, updateContact } = useData();
  const [pipeline, setPipeline] = useState('buyer');
  const [editingContact, setEditingContact] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);

  const stages = PIPELINE_STAGES[pipeline];

  const columns = useMemo(() => {
    return stages.map((stage) => {
      const cards = contacts.filter((c) => c.pipeline_name === pipeline && c.pipeline_stage === stage);
      return {
        stage,
        cards,
        totalValue: cards.reduce((sum, c) => sum + (c.deal_value || 0), 0),
      };
    });
  }, [contacts, pipeline, stages]);

  function handleDragStart(e, contactId) {
    e.dataTransfer.setData('text/plain', contactId);
  }

  function handleDrop(e, stage) {
    e.preventDefault();
    const contactId = e.dataTransfer.getData('text/plain');
    if (contactId) updateContact(contactId, { pipeline_stage: stage });
    setDragOverStage(null);
  }

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-bold">Pipelines</h2>
        <div>
          <label htmlFor="pipeline-select" className="sr-only">Select pipeline</label>
          <select
            id="pipeline-select"
            value={pipeline}
            onChange={(e) => setPipeline(e.target.value)}
            className="border border-black/20 rounded px-3 py-2 font-semibold"
          >
            {PIPELINE_OPTIONS.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {columns.map((col) => (
          <div
            key={col.stage}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverStage(col.stage);
            }}
            onDragLeave={() => setDragOverStage(null)}
            onDrop={(e) => handleDrop(e, col.stage)}
            className={`flex-shrink-0 w-72 rounded-lg border ${
              dragOverStage === col.stage ? 'border-brand-pink bg-brand-pink/5' : 'border-black/10 bg-gray-50'
            }`}
          >
            <div className="p-3 border-b border-black/10 bg-brand-black text-white rounded-t-lg">
              <p className="font-display font-bold">{STAGE_LABELS[col.stage] || col.stage}</p>
              <p className="text-xs text-white/70">
                {col.cards.length} contacts &middot; {formatCurrency(col.totalValue)}
              </p>
            </div>
            <div className="p-2 flex flex-col gap-2 min-h-[200px]">
              {col.cards.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-6">No contacts in this stage.</p>
              ) : (
                col.cards.map((c) => (
                  <div
                    key={c.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, c.id)}
                    onClick={() => setEditingContact(c)}
                    className="bg-white border border-black/10 rounded-md p-3 shadow-sm cursor-grab hover:border-brand-aqua hover:shadow-md transition-shadow"
                  >
                    <p className="font-semibold text-sm">{c.name}</p>
                    {c.deal_value && <p className="text-sm text-brand-green font-semibold">{formatCurrency(c.deal_value)}</p>}
                    <p className="text-xs text-gray-500">{formatDate(c.last_interaction)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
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
