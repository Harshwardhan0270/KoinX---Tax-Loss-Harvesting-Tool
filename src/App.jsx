import { HarvestProvider, useHarvest } from './context/HarvestContext';
import CapitalGainsCard from './components/CapitalGainsCard';
import HoldingsTable from './components/HoldingsTable';

function Dashboard() {
  const { capitalGains, afterHarvestingGains, loading, error } = useHarvest();

  const preRealised = capitalGains
    ? (capitalGains.stcg.profits - capitalGains.stcg.losses) +
      (capitalGains.ltcg.profits - capitalGains.ltcg.losses)
    : 0;

  const postRealised = afterHarvestingGains
    ? (afterHarvestingGains.stcg.profits - afterHarvestingGains.stcg.losses) +
      (afterHarvestingGains.ltcg.profits - afterHarvestingGains.ltcg.losses)
    : 0;

  const savings = preRealised > postRealised ? preRealised - postRealised : null;

  return (
    <div className="min-h-screen bg-[#0f1320] text-white">
      {/* Navbar */}
      <nav className="bg-[#1a1f2e] border-b border-gray-700/50 px-6 py-4 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold text-sm">K</div>
          <span className="font-bold text-lg">KoinX</span>
        </div>
        <span className="text-gray-500 text-sm ml-2">Tax Loss Harvesting</span>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Page title */}
        <div>
          <h1 className="text-2xl font-bold">Tax Loss Harvesting</h1>
          <p className="text-gray-400 text-sm mt-1">
            Optimise your tax liability by harvesting losses from your portfolio
          </p>
        </div>

        {/* Info banner */}
        <div className="bg-blue-900/30 border border-blue-700/40 rounded-xl px-5 py-3 text-sm text-blue-200 flex items-start gap-3">
          <span className="text-blue-400 mt-0.5">ℹ️</span>
          <span>
            <strong>How it works:</strong> Select holdings below to simulate harvesting losses.
            The &quot;After Harvesting&quot; card updates in real-time to show your potential tax savings.
          </span>
        </div>

        {/* Capital Gains Cards */}
        {loading ? (
          <div className="flex gap-4">
            {[0, 1].map((i) => (
              <div key={i} className="flex-1 bg-[#1a1f2e] rounded-2xl h-48 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="text-red-400 bg-red-900/20 rounded-xl px-5 py-4">{error}</div>
        ) : (
          <div className="flex flex-col md:flex-row gap-4">
            <CapitalGainsCard
              title="Pre Harvesting"
              gains={capitalGains}
              isAfter={false}
            />
            <CapitalGainsCard
              title="After Harvesting"
              gains={afterHarvestingGains}
              isAfter={true}
              savings={savings}
            />
          </div>
        )}

        {/* Holdings Table */}
        <HoldingsTable />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <HarvestProvider>
      <Dashboard />
    </HarvestProvider>
  );
}
