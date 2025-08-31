import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card rounded-lg border p-4 text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
            <Icon name={stat?.icon} size={24} color="var(--color-primary)" />
          </div>
          <div className="text-2xl font-bold text-foreground mb-1">{stat?.value}</div>
          <div className="text-sm text-muted-foreground">{stat?.label}</div>
          {stat?.change && (
            <div className={`text-xs mt-1 flex items-center justify-center space-x-1 ${
              stat?.change > 0 ? 'text-secondary' : 'text-error'
            }`}>
              <Icon name={stat?.change > 0 ? 'TrendingUp' : 'TrendingDown'} size={12} />
              <span>{Math.abs(stat?.change)}%</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;