import { RiskLevel } from '@/types';
import Badge from '../common/Badge';

interface ResultCardProps {
  score: number;
  maxScore: number;
  level: RiskLevel;
}

export default function ResultCard({ score, maxScore, level }: ResultCardProps) {
  const percentage = (score / maxScore) * 100;

  return (
    <div className="text-center space-y-6">
      {/* Animated Circle Score */}
      <div className="flex justify-center">
        <svg width="200" height="200" viewBox="0 0 200 200" className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke={level === 'low' ? '#16A34A' : level === 'medium' ? '#F59E0B' : '#DC2626'}
            strokeWidth="8"
            strokeDasharray={`${(percentage / 100) * 565.48} 565.48`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.5s ease' }}
          />
          {/* Center text */}
          <text
            x="100"
            y="100"
            textAnchor="middle"
            dy="0.3em"
            className="text-2xl font-bold fill-text-main"
            fontSize="32"
          >
            {score}/{maxScore}
          </text>
        </svg>
      </div>

      {/* Risk Badge */}
      <div className="flex justify-center">
        <Badge status={level} />
      </div>

      {/* Risk Explanation */}
      <div>
        <h3 className="text-lg font-semibold text-text-main">
          {level === 'low'
            ? 'Risiko Rendah'
            : level === 'medium'
            ? 'Risiko Sedang'
            : 'Risiko Tinggi'}
        </h3>
        <p className="text-text-soft mt-2">
          {level === 'low'
            ? 'Anda memiliki kesadaran yang baik tentang risiko digital. Pertahankan kewaspadaan ini!'
            : level === 'medium'
            ? 'Anda memiliki beberapa tanda kerentanan. Pelajari lebih lanjut tentang ancaman digital.'
            : 'Anda memiliki risiko tinggi terhadap ancaman digital. Segera ambil tindakan pencegahan!'}
        </p>
      </div>
    </div>
  );
}
