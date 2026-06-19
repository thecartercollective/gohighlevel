import Papa from 'papaparse';

let importCounter = 0;

export function parseContactsCsv(file, onComplete) {
  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: (results) => {
      const rows = results.data;
      const contacts = rows
        .map((row) => {
          const name = row.name || row.Name || row['Full Name'] || '';
          if (!name.trim()) return null;
          importCounter += 1;
          return {
            id: `IMP${Date.now()}${importCounter}`,
            name: name.trim(),
            phone: row.phone || row.Phone || row['Phone Number'] || '',
            email: row.email || row.Email || '',
            segment: (row.segment || row.Segment || 'buyer').toLowerCase(),
            pipeline_name: row.pipeline_name || '',
            pipeline_stage: row.pipeline_stage || '',
            deal_value: row.deal_value ? Number(row.deal_value) : null,
            last_interaction: row.last_interaction || new Date().toISOString().slice(0, 10),
            assigned_agent: row.assigned_agent || 'Tara Carter',
            tags: row.tags ? row.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
            notes: row.notes || '',
          };
        })
        .filter(Boolean);
      onComplete(contacts);
    },
  });
}

export function exportContactsCsv(contacts) {
  const csv = Papa.unparse(
    contacts.map((c) => ({
      ...c,
      tags: (c.tags || []).join(', '),
    }))
  );
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `carter-collective-contacts-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
