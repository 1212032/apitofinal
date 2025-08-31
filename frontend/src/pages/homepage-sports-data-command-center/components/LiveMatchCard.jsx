import React from 'react';
import Icon from '../../../components/AppIcon';

const LiveMatchCard = ({ match }) => {
  const getMatchStatusColor = (status) => {
    switch (status) {
      case 'live':
        return 'text-secondary';
      case 'finished':
        return 'text-muted-foreground';
      case 'upcoming':
        return 'text-accent';
      default:
        return 'text-muted-foreground';
    }
  };

  const getMatchStatusText = (status, time) => {
    switch (status) {
      case 'live':
        return `${time}'`;
      case 'finished':
        return 'Final';
      case 'upcoming':
        return time;
      default:
        return time;
    }
  };

  return (
    <div className="card-elevated p-4 hover:shadow-brand transition-all duration-300 smooth-interaction">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-medium text-muted-foreground">{match?.competition}</span>
          {match?.status === 'live' && (
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
              <span className="text-xs font-mono text-secondary">AO VIVO</span>
            </div>
          )}
        </div>
        <span className={`text-sm font-mono font-medium ${getMatchStatusColor(match?.status)}`}>
          {getMatchStatusText(match?.status, match?.time)}
        </span>
      </div>
      <div className="space-y-3">
        {/* Home Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">{match?.homeTeam?.name?.substring(0, 3)?.toUpperCase()}</span>
            </div>
            <span className="font-medium">{match?.homeTeam?.name}</span>
          </div>
          <span className="text-2xl font-bold text-brand-primary">{match?.homeScore}</span>
        </div>

        {/* Away Team */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
              <span className="text-xs font-bold">{match?.awayTeam?.name?.substring(0, 3)?.toUpperCase()}</span>
            </div>
            <span className="font-medium">{match?.awayTeam?.name}</span>
          </div>
          <span className="text-2xl font-bold text-brand-primary">{match?.awayScore}</span>
        </div>
      </div>
      {/* Match Stats */}
      {match?.status === 'live' && match?.stats && (
        <div className="mt-4 pt-3 border-t">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xs text-muted-foreground">Posse</div>
              <div className="text-sm font-semibold">{match?.stats?.possession}%</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Remates</div>
              <div className="text-sm font-semibold">{match?.stats?.shots}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Cantos</div>
              <div className="text-sm font-semibold">{match?.stats?.corners}</div>
            </div>
          </div>
        </div>
      )}
      {/* Quick Actions */}
      <div className="mt-4 flex items-center justify-between">
        <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <Icon name="BarChart3" size={14} />
          <span>Estatísticas</span>
        </button>
        <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <Icon name="Bell" size={14} />
          <span>Notificar</span>
        </button>
      </div>
    </div>
  );
};

export default LiveMatchCard;