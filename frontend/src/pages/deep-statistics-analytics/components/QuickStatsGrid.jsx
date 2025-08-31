import React from 'react';
import Icon from '../../../components/AppIcon';

const QuickStatsGrid = () => {
  const quickStats = [
    {
      id: 1,
      title: "Golos Marcados",
      value: "1.247",
      change: "+12.3%",
      trend: "up",
      icon: "Target",
      description: "Esta época vs anterior",
      color: "text-secondary"
    },
    {
      id: 2,
      title: "Média de Posse",
      value: "58.4%",
      change: "+2.1%",
      trend: "up",
      icon: "Clock",
      description: "Primeira Liga 2024/25",
      color: "text-primary"
    },
    {
      id: 3,
      title: "Cartões Amarelos",
      value: "892",
      change: "-8.7%",
      trend: "down",
      icon: "AlertTriangle",
      description: "Redução disciplinar",
      color: "text-warning"
    },
    {
      id: 4,
      title: "Espectadores",
      value: "2.1M",
      change: "+15.2%",
      trend: "up",
      icon: "Users",
      description: "Assistência total",
      color: "text-accent"
    },
    {
      id: 5,
      title: "Eficácia Ofensiva",
      value: "23.8%",
      change: "+4.2%",
      trend: "up",
      icon: "TrendingUp",
      description: "Remates à baliza",
      color: "text-secondary"
    },
    {
      id: 6,
      title: "Defesas por Jogo",
      value: "4.2",
      change: "-1.3%",
      trend: "down",
      icon: "Shield",
      description: "Média dos guarda-redes",
      color: "text-primary"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {quickStats?.map((stat) => (
        <div
          key={stat?.id}
          className="card-elevated p-6 hover:shadow-brand transition-all duration-300 smooth-interaction group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
            
            <div className={`flex items-center space-x-1 text-sm font-medium ${
              stat?.trend === 'up' ? 'text-secondary' : 'text-error'
            }`}>
              <Icon 
                name={stat?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                size={14} 
              />
              <span>{stat?.change}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              {stat?.title}
            </h3>
            <div className="text-2xl font-bold text-foreground">
              {stat?.value}
            </div>
            <p className="text-xs text-muted-foreground">
              {stat?.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickStatsGrid;