interface BarChartProps {
  title: string;
  data: Array<{ label: string; value: number; color?: string }>;
  maxValue?: number;
  showValues?: boolean;
  variant?: 'vertical' | 'horizontal';
}

export default function CSSBarChart({
  title,
  data,
  maxValue,
  showValues = true,
  variant = 'vertical',
}: BarChartProps) {
  const max = maxValue || Math.max(...data.map((d) => d.value), 1);
  const colorMap: Record<string, string> = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    red: 'bg-red-500',
    amber: 'bg-amber-500',
    purple: 'bg-purple-500',
  };

  if (variant === 'horizontal') {
    return (
      <div className="space-y-4">
        <h3 className="font-semibold text-text-main">{title}</h3>
        <div className="space-y-3">
          {data.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-text-soft">{item.label}</span>
                {showValues && <span className="text-sm font-medium text-text-main">{item.value}</span>}
              </div>
              <div className="w-full bg-muted rounded-full h-6 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${colorMap[item.color || 'blue']}`}
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-text-main">{title}</h3>
      <div className="flex items-end justify-center gap-3" style={{ minHeight: '200px' }}>
        {data.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center flex-1">
            <div className="w-full flex flex-col items-center">
              {showValues && (
                <span className="text-xs text-text-soft mb-1">{item.value}</span>
              )}
              <div className="w-full max-w-15 rounded-t-lg overflow-hidden bg-muted flex flex-col justify-end">
                <div
                  className={`w-full transition-all ${colorMap[item.color || 'blue']}`}
                  style={{ height: `${(item.value / max) * 150}px` }}
                />
              </div>
            </div>
            <p className="text-xs text-text-soft mt-2 text-center">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
