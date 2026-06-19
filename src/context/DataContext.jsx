import { useEffect, useState } from 'react';
import { SAMPLE_CONTACTS, SAMPLE_CLOSED_DEALS, SAMPLE_CAMPAIGNS } from '../data/sampleData';
import { loadFromStorage, saveToStorage, clearAllStorage } from '../utils/storage';
import { DataContext } from './DataContextDef';

export function DataProvider({ children }) {
  const [contacts, setContacts] = useState(() => loadFromStorage('contacts', SAMPLE_CONTACTS));
  const [closedDeals, setClosedDeals] = useState(() => loadFromStorage('closedDeals', SAMPLE_CLOSED_DEALS));
  const [campaigns, setCampaigns] = useState(() => loadFromStorage('campaigns', SAMPLE_CAMPAIGNS));
  const [userName, setUserName] = useState(() => loadFromStorage('userName', 'Tara Carter'));

  useEffect(() => saveToStorage('contacts', contacts), [contacts]);
  useEffect(() => saveToStorage('closedDeals', closedDeals), [closedDeals]);
  useEffect(() => saveToStorage('campaigns', campaigns), [campaigns]);
  useEffect(() => saveToStorage('userName', userName), [userName]);

  function updateContact(id, updates) {
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }

  function addContacts(newContacts) {
    setContacts((prev) => {
      const existingKeys = new Set(prev.map((c) => `${c.name.toLowerCase()}|${c.phone}|${c.email.toLowerCase()}`));
      const toAdd = newContacts.filter((c) => !existingKeys.has(`${c.name.toLowerCase()}|${c.phone}|${c.email.toLowerCase()}`));
      return [...prev, ...toAdd];
    });
  }

  function bulkUpdateContacts(ids, updates) {
    setContacts((prev) => prev.map((c) => (ids.includes(c.id) ? { ...c, ...updates } : c)));
  }

  function addClosedDeal(deal) {
    setClosedDeals((prev) => [...prev, deal]);
  }

  function resetAllData() {
    clearAllStorage();
    setContacts(SAMPLE_CONTACTS);
    setClosedDeals(SAMPLE_CLOSED_DEALS);
    setCampaigns(SAMPLE_CAMPAIGNS);
    setUserName('Tara Carter');
  }

  return (
    <DataContext.Provider
      value={{
        contacts,
        setContacts,
        closedDeals,
        setClosedDeals,
        campaigns,
        setCampaigns,
        userName,
        setUserName,
        updateContact,
        addContacts,
        bulkUpdateContacts,
        addClosedDeal,
        resetAllData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
