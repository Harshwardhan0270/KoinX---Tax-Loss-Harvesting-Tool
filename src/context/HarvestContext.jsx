import { createContext, useContext, useState, useEffect } from 'react';
import { fetchHoldings, fetchCapitalGains } from '../api/mockApi';

const HarvestContext = createContext(null);

export function HarvestProvider({ children }) {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([h, cg]) => {
        // Add a stable unique id to each holding
        setHoldings(h.map((item, i) => ({ ...item, id: `${item.coin}-${i}` })));
        setCapitalGains(cg.capitalGains);
      })
      .catch(() => setError('Failed to load data. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const toggleHolding = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedIds.size === holdings.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(holdings.map((h) => h.id)));
    }
  };

  // Compute after-harvesting capital gains
  const afterHarvestingGains = (() => {
    if (!capitalGains) return null;
    let stcgProfits = capitalGains.stcg.profits;
    let stcgLosses = capitalGains.stcg.losses;
    let ltcgProfits = capitalGains.ltcg.profits;
    let ltcgLosses = capitalGains.ltcg.losses;

    for (const id of selectedIds) {
      const holding = holdings.find((h) => h.id === id);
      if (!holding) continue;

      const stcgGain = holding.stcg.gain;
      const ltcgGain = holding.ltcg.gain;

      if (stcgGain > 0) stcgProfits += stcgGain;
      else stcgLosses += Math.abs(stcgGain);

      if (ltcgGain > 0) ltcgProfits += ltcgGain;
      else ltcgLosses += Math.abs(ltcgGain);
    }

    return {
      stcg: { profits: stcgProfits, losses: stcgLosses },
      ltcg: { profits: ltcgProfits, losses: ltcgLosses }
    };
  })();

  return (
    <HarvestContext.Provider value={{
      holdings, capitalGains, afterHarvestingGains,
      selectedIds, toggleHolding, toggleAll,
      loading, error, showAll, setShowAll
    }}>
      {children}
    </HarvestContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useHarvest = () => useContext(HarvestContext);
