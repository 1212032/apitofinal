import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PredictionLeague = () => {
  const [activeTab, setActiveTab] = useState('weekly');

  const leaderboardData = {
    weekly: [
      {
        id: 1,
        rank: 1,
        name: "João Silva",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        points: 847,
        accuracy: 78,
        predictions: 12,
        badge: "crown"
      },
      {
        id: 2,
        rank: 2,
        name: "Maria Santos",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        points: 823,
        accuracy: 76,
        predictions: 11,
        badge: "medal"
      },
      {
        id: 3,
        rank: 3,
        name: "Pedro Costa",
        avatar: "https://randomuser.me/api/portraits/men/56.jpg",
        points: 801,
        accuracy: 74,
        predictions: 13,
        badge: "medal"
      },
      {
        id: 4,
        rank: 4,
        name: "Ana Rodrigues",
        avatar: "https://randomuser.me/api/portraits/women/68.jpg",
        points: 789,
        accuracy: 72,
        predictions: 10,
        badge: null
      },
      {
        id: 5,
        rank: 5,
        name: "Carlos Ferreira",
        avatar: "https://randomuser.me/api/portraits/men/78.jpg",
        points: 776,
        accuracy: 71,
        predictions: 14,
        badge: null
      }
    ],
    monthly: [
      {
        id: 1,
        rank: 1,
        name: "Maria Santos",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        points: 3247,
        accuracy: 79,
        predictions: 45,
        badge: "crown"
      },
      {
        id: 2,
        rank: 2,
        name: "João Silva",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        points: 3198,
        accuracy: 77,
        predictions: 48,
        badge: "medal"
      }
    ]
  };

  const tabs = [
    { id: 'weekly', label: 'Semanal', icon: 'Calendar' },
    { id: 'monthly', label: 'Mensal', icon: 'CalendarDays' },
    { id: 'alltime', label: 'Histórico', icon: 'Trophy' }
  ];

  const getRankIcon = (rank, badge) => {
    if (badge === 'crown') return { name: 'Crown', color: '#FFD700' };
    if (badge === 'medal' && rank === 2) return { name: 'Medal', color: '#C0C0C0' };
    if (badge === 'medal' && rank === 3) return { name: 'Award', color: '#CD7F32' };
    return { name: 'User', color: 'currentColor' };
  };

  return (
    <div className="bg-card rounded-lg border">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center">
            <Icon name="Trophy" size={20} className="mr-2 text-accent" />
            Liga de Previsões
          </h3>
          <Button variant="outline" size="sm">
            <Icon name="Plus" size={14} />
            Participar
          </Button>
        </div>
        
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={14} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-3">
          {leaderboardData?.[activeTab]?.map((user) => {
            const rankIcon = getRankIcon(user?.rank, user?.badge);
            
            return (
              <div
                key={user?.id}
                className={`flex items-center space-x-4 p-3 rounded-lg transition-colors ${
                  user?.rank <= 3 ? 'bg-accent/5 border border-accent/20' : 'hover:bg-muted/50'
                }`}
              >
                <div className="flex items-center justify-center w-8 h-8">
                  {user?.rank <= 3 ? (
                    <Icon name={rankIcon?.name} size={20} color={rankIcon?.color} />
                  ) : (
                    <span className="text-sm font-bold text-muted-foreground">#{user?.rank}</span>
                  )}
                </div>
                <Image
                  src={user?.avatar}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium text-foreground truncate">{user?.name}</h4>
                    {user?.rank === 1 && (
                      <Icon name="Zap" size={14} className="text-accent" />
                    )}
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>{user?.predictions} previsões</span>
                    <span>{user?.accuracy}% precisão</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">{user?.points}</div>
                  <div className="text-xs text-muted-foreground">pontos</div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">A tua posição: #47</span>
            <Button variant="ghost" size="sm">
              Ver classificação completa
              <Icon name="ArrowRight" size={14} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionLeague;