import { formatCurrency } from '../utils/format';

function GainRow({ label, profits, losses }) {
  const net = profits - losses;
  return (
    <div className="grid grid-cols-3 gap-2 text-sm py-2">
      <span className="text-gray-400">{label}</span>
      <span className={profits >= 0 ? 'text-green-400' : 'text-red-400'}>
        {formatCurrency(profits)}
      </span>
      <span className={losses > 0 ? 'text-red-400' : 'text-gray-300'}>
        -{formatCurrency(losses)}
      </span>
    </div>
  );
}

export default function CapitalGainsCard({ title, gains, isAfter, savings }) {
  if (!gains) return null;

  const stcgNet = gains.stcg.profits - gains.stcg.losses;
  const ltcgNet = gains.ltcg.profits - gains.ltcg.losses;
  const realised = stcgNet + ltcgNet;

  const cardBg = isAfter
    ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white'
    : 'bg-[#1a1f2e] text-white';

  const headerBg = isAfter ? 'bg-blue-900/40' : 'bg-[#252b3b]';
  const dividerColor = isAfter ? 'border-blue-400/30' : 'border-gray-700';

  return (
    <div className={`rounded-2xl overflow-hidden flex-1 min-w-0 ${cardBg}`}>
      {/* Header */}
      <div className={`px-5 py-4 ${headerBg}`}>
        <h2 className="font-semibold text-base">{title}</h2>
      </div>

      <div className="px-5 py-4">
        {/* Column headers */}
        <div className="grid grid-cols-3 gap-2 text-xs text-gray-400 mb-1">
          <span></span>
          <span>Profits</span>
          <span>Losses</span>
        </div>

        <div className={`border-t ${dividerColor}`}>
          <GainRow
            label="Short-term"
            profits={gains.stcg.profits}
            losses={gains.stcg.losses}
          />
          <div className={`border-t ${dividerColor}`} />
          <GainRow
            label="Long-term"
            profits={gains.ltcg.profits}
            losses={gains.ltcg.losses}
          />
        </div>

        <div className={`border-t ${dividerColor} mt-2 pt-3 flex justify-between items-center`}>
          <span className="text-sm text-gray-300">Realised Capital Gains</span>
          <span className={`font-bold text-base ${realised >= 0 ? 'text-green-400' : 'text-red-400'}`}>
            {formatCurrency(realised)}
          </span>
        </div>

        {isAfter && savings !== null && savings > 0 && (
          <div className="mt-3 bg-green-500/20 border border-green-400/40 rounded-lg px-4 py-2 text-sm text-green-300 text-center">
            🎉 You&apos;re going to save <span className="font-bold">{formatCurrency(savings)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
