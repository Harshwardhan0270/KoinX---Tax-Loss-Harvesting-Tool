import { useHarvest } from '../context/HarvestContext';
import { formatCurrency, formatNumber } from '../utils/format';

const INITIAL_ROWS = 5;

function GainCell({ gain, balance }) {
  const isNeg = gain < 0;
  return (
    <div>
      <div className={`font-medium text-sm ${isNeg ? 'text-red-400' : 'text-green-400'}`}>
        {isNeg ? '-' : '+'}{formatCurrency(Math.abs(gain))}
      </div>
      <div className="text-xs text-gray-400">{formatNumber(balance)}</div>
    </div>
  );
}

export default function HoldingsTable() {
  const { holdings, selectedIds, toggleHolding, toggleAll, loading, error, showAll, setShowAll } = useHarvest();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16 text-gray-400">
        <svg className="animate-spin h-6 w-6 mr-3 text-blue-400" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
        Loading holdings...
      </div>
    );
  }

  if (error) {
    return <div className="text-red-400 text-center py-8">{error}</div>;
  }

  const allSelected = selectedIds.size === holdings.length && holdings.length > 0;
  const someSelected = selectedIds.size > 0 && !allSelected;
  const visibleHoldings = showAll ? holdings : holdings.slice(0, INITIAL_ROWS);

  return (
    <div className="bg-[#1a1f2e] rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-700">
        <h2 className="font-semibold text-white text-base">Holdings</h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Select assets to harvest losses and reduce your tax liability
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-400 text-xs border-b border-gray-700">
              <th className="px-5 py-3 w-10">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(el) => { if (el) el.indeterminate = someSelected; }}
                  onChange={toggleAll}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                  aria-label="Select all holdings"
                />
              </th>
              <th className="px-3 py-3">Asset</th>
              <th className="px-3 py-3 text-right">Holdings / Avg Buy Price</th>
              <th className="px-3 py-3 text-right">Current Price</th>
              <th className="px-3 py-3 text-right">Short-Term Gain</th>
              <th className="px-3 py-3 text-right">Long-Term Gain</th>
              <th className="px-3 py-3 text-right">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((holding) => {
              const isSelected = selectedIds.has(holding.id);
              return (
                <tr
                  key={holding.id}
                  onClick={() => toggleHolding(holding.id)}
                  className={`border-b border-gray-700/50 cursor-pointer transition-colors
                    ${isSelected ? 'bg-blue-900/20' : 'hover:bg-gray-800/40'}`}
                >
                  <td className="px-5 py-4">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleHolding(holding.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-4 h-4 accent-blue-500 cursor-pointer"
                      aria-label={`Select ${holding.coinName}`}
                    />
                  </td>
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={holding.logo}
                        alt={holding.coin}
                        className="w-8 h-8 rounded-full object-cover bg-gray-700"
                        onError={(e) => { e.target.src = 'https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg'; }}
                      />
                      <div>
                        <div className="font-medium text-white">{holding.coin}</div>
                        <div className="text-xs text-gray-400 max-w-[140px] truncate">{holding.coinName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-right">
                    <div className="text-white">{formatNumber(holding.totalHolding)}</div>
                    <div className="text-xs text-gray-400">{formatCurrency(holding.averageBuyPrice)}</div>
                  </td>
                  <td className="px-3 py-4 text-right text-white">
                    {formatCurrency(holding.currentPrice)}
                  </td>
                  <td className="px-3 py-4 text-right">
                    <GainCell gain={holding.stcg.gain} balance={holding.stcg.balance} />
                  </td>
                  <td className="px-3 py-4 text-right">
                    <GainCell gain={holding.ltcg.gain} balance={holding.ltcg.balance} />
                  </td>
                  <td className="px-3 py-4 text-right text-gray-300">
                    {isSelected ? formatNumber(holding.totalHolding) : '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {holdings.length > INITIAL_ROWS && (
        <div className="px-5 py-3 border-t border-gray-700 text-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
          >
            {showAll ? 'View Less ↑' : `View All ${holdings.length} Assets ↓`}
          </button>
        </div>
      )}
    </div>
  );
}
