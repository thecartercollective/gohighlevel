import { useState } from 'react';
import { X } from 'lucide-react';
import { AGENTS, PIPELINE_STAGES, STAGE_LABELS } from '../data/sampleData';

const SEGMENTS = ['buyer', 'seller', 'agent', 'past_client'];

export default function ContactModal({ contact, onClose, onSave }) {
  const [form, setForm] = useState({ ...contact });

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
    onClose();
  }

  const stages = form.pipeline_name && PIPELINE_STAGES[form.pipeline_name] ? PIPELINE_STAGES[form.pipeline_name] : [];

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-black/10">
          <h3 id="contact-modal-title" className="font-display text-xl font-bold">
            Edit Contact
          </h3>
          <button onClick={onClose} aria-label="Close dialog" className="p-1 hover:text-brand-pink">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-4">
          <div>
            <label htmlFor="cf-name" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Name</label>
            <input id="cf-name" type="text" required value={form.name} onChange={(e) => handleChange('name', e.target.value)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cf-phone" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Phone</label>
              <input id="cf-phone" type="tel" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua" />
            </div>
            <div>
              <label htmlFor="cf-email" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Email</label>
              <input id="cf-email" type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cf-segment" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Segment</label>
              <select id="cf-segment" value={form.segment} onChange={(e) => handleChange('segment', e.target.value)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua">
                {SEGMENTS.map((s) => (
                  <option key={s} value={s}>{s.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cf-agent" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Assigned Agent</label>
              <select id="cf-agent" value={form.assigned_agent} onChange={(e) => handleChange('assigned_agent', e.target.value)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua">
                {AGENTS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cf-pipeline" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Pipeline</label>
              <select id="cf-pipeline" value={form.pipeline_name || ''} onChange={(e) => handleChange('pipeline_name', e.target.value)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua">
                <option value="">None</option>
                {Object.keys(PIPELINE_STAGES).map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="cf-stage" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Stage</label>
              <select id="cf-stage" value={form.pipeline_stage || ''} onChange={(e) => handleChange('pipeline_stage', e.target.value)} disabled={!stages.length} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua disabled:bg-gray-100">
                <option value="">None</option>
                {stages.map((s) => (
                  <option key={s} value={s}>{STAGE_LABELS[s]}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cf-value" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Deal Value ($)</label>
            <input id="cf-value" type="number" min="0" value={form.deal_value ?? ''} onChange={(e) => handleChange('deal_value', e.target.value ? Number(e.target.value) : null)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua" />
          </div>

          <div>
            <label htmlFor="cf-tags" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Tags (comma-separated)</label>
            <input id="cf-tags" type="text" value={(form.tags || []).join(', ')} onChange={(e) => handleChange('tags', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua" />
          </div>

          <div>
            <label htmlFor="cf-notes" className="block text-xs font-semibold uppercase text-gray-500 mb-1">Notes</label>
            <textarea id="cf-notes" rows={3} value={form.notes || ''} onChange={(e) => handleChange('notes', e.target.value)} className="w-full border border-black/20 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-aqua" />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded font-semibold border border-black/20 hover:bg-gray-100">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded font-semibold bg-brand-pink text-white hover:opacity-90">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
