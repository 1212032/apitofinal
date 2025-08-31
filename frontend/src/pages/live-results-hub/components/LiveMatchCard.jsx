import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LiveMatchCard = ({ match }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getMatchStatusColor = (status) => {
    switch (status) {
      case 'live': return 'text-secondary';
      case 'finished': return 'text-muted-foreground';
      case 'upcoming': return 'text-accent';
      default: return 'text-muted-foreground';
    }
  };

  const getMatchStatusBg = (status) => {
    switch (status) {
      case 'live': return 'bg-secondary/10 border-secondary/20';
      case 'finished': return 'bg-muted/50 border-border';
      case 'upcoming': return 'bg-accent/10 border-accent/20';
      default: return 'bg-card border-border';
    }
  };

  return (
    <div className={`card-elevated ${getMatchStatusBg(match?.status)} transition-all duration-300 hover:shadow-brand`}>
      <div className="p-4">
        {/* Match Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${match?.status === 'live' ? 'bg-secondary animate-pulse-live' : 'bg-muted-foreground'}`}></div>
            <span className="text-xs font-mono text-muted-foreground">{match?.league}</span>
          </div>
          <div className="flex items-center space-x-2">
            {match?.status === 'live' && (
              <span className="text-xs font-mono text-secondary font-semibold">{match?.minute}'</span>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded-md hover:bg-muted transition-colors"
            >
              <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
            </button>
          </div>
        </div>

        {/* Teams and Score */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex-1">
            {/* Home Team */}
            <div className="flex items-center space-x-3 mb-2">
              <Image
                src={match?.homeTeam?.logo}
                alt={match?.homeTeam?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="font-medium text-foreground">{match?.homeTeam?.name}</span>
            </div>
            
            {/* Away Team */}
            <div className="flex items-center space-x-3">
              <Image
                src={match?.awayTeam?.logo}
                alt={match?.awayTeam?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="font-medium text-foreground">{match?.awayTeam?.name}</span>
            </div>
          </div>

          {/* Score */}
          <div className="text-right">
            <div className={`text-2xl font-bold ${getMatchStatusColor(match?.status)}`}>
              {match?.homeScore} - {match?.awayScore}
            </div>
            {match?.status === 'upcoming' && (
              <div className="text-xs text-muted-foreground mt-1">
                {new Date(match.kickoff)?.toLocaleTimeString('pt-PT', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        {match?.status === 'live' && (
          <div className="flex justify-between text-xs text-muted-foreground mb-3">
            <div className="flex items-center space-x-1">
              <Icon name="Target" size={12} />
              <span>{match?.stats?.shotsOnTarget?.home}-{match?.stats?.shotsOnTarget?.away}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Circle" size={12} />
              <span>{match?.stats?.possession?.home}%-{match?.stats?.possession?.away}%</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Flag" size={12} />
              <span>{match?.stats?.corners?.home}-{match?.stats?.corners?.away}</span>
            </div>
          </div>
        )}

        {/* Expanded Content */}
        {isExpanded && (
          <div className="border-t pt-3 mt-3 space-y-3">
            {/* Recent Events */}
            {match?.events && match?.events?.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold mb-2 flex items-center">
                  <Icon name="Clock" size={14} className="mr-1" />
                  Eventos Recentes
                </h4>
                <div className="space-y-2">
                  {match?.events?.slice(0, 3)?.map((event, index) => (
                    <div key={index} className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-muted-foreground">{event?.minute}'</span>
                        <Icon 
                          name={event?.type === 'goal' ? 'Target' : event?.type === 'card' ? 'Square' : 'ArrowRight'} 
                          size={12} 
                          className={event?.type === 'goal' ? 'text-secondary' : event?.type === 'card' ? 'text-warning' : 'text-muted-foreground'}
                        />
                        <span>{event?.player}</span>
                      </div>
                      <span className="text-muted-foreground">{event?.team}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Head to Head */}
            <div>
              <h4 className="text-sm font-semibold mb-2 flex items-center">
                <Icon name="BarChart3" size={14} className="mr-1" />
                Histórico (Últimos 5)
              </h4>
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">Vitórias</span>
                <div className="flex space-x-1">
                  <span className="font-semibold">{match?.headToHead?.homeWins}</span>
                  <span className="text-muted-foreground">-</span>
                  <span className="font-semibold">{match?.headToHead?.draws}</span>
                  <span className="text-muted-foreground">-</span>
                  <span className="font-semibold">{match?.headToHead?.awayWins}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2 pt-2">
              <button className="flex-1 py-2 px-3 text-xs bg-muted hover:bg-muted/80 rounded-md transition-colors flex items-center justify-center space-x-1">
                <Icon name="BarChart3" size={12} />
                <span>Estatísticas</span>
              </button>
              <button className="flex-1 py-2 px-3 text-xs bg-muted hover:bg-muted/80 rounded-md transition-colors flex items-center justify-center space-x-1">
                <Icon name="MessageCircle" size={12} />
                <span>Comentários</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveMatchCard;