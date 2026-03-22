import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

interface PriceBadgeProps {
  price: number;
  pricePerSqm?: number;
  trend?: 'up' | 'down' | 'stable';
  trendPercent?: number;
  className?: string;
}

export function PriceBadge({
  price,
  pricePerSqm,
  trend,
  trendPercent,
  className = '',
}: PriceBadgeProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-primary">
          {formatPrice(price)}
        </span>
        {trend && (
          <div
            className={`flex items-center gap-1 text-sm font-medium ${
              trend === 'up'
                ? 'text-green-600'
                : trend === 'down'
                ? 'text-red-600'
                : 'text-gray-600'
            }`}
          >
            {trend === 'up' ? (
              <TrendingUp size={16} />
            ) : trend === 'down' ? (
              <TrendingDown size={16} />
            ) : null}
            {trendPercent && <span>{Math.abs(trendPercent)}%</span>}
          </div>
        )}
      </div>
      {pricePerSqm && (
        <p className="text-sm text-muted-foreground">
          {formatPrice(pricePerSqm)}/м²
        </p>
      )}
    </div>
  );
}
