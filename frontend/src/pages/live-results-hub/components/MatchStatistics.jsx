import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const MatchStatistics = ({ matchId }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock detailed statistics
  const matchStats = {
    overview: {
      possession: { home: 58, away: 42 },
      shots: { home: 14, away: 8 },
      shotsOnTarget: { home: 6, away: 3 },
      corners: { home: 7, away: 4 },
      fouls: { home: 12, away: 16 },
      yellowCards: { home: 2, away: 3 },
      redCards: { home: 0, away: 1 }
    },
    detailed: {
      passes: { home: 487, away: 312 },
      passAccuracy: { home: 89, away: 84 },
      crosses: { home: 18, away: 12 },
      tackles: { home: 23, away: 28 },
      interceptions: { home: 15, away: 19 },
      offsides: { home: 3, away: 5 },
      saves: { home: 2, away: 5 }
    },
    players: [
      {
        name: 'Pedro Gonçalves',
        team: 'home',
        position: 'MC',
        rating: 8.7,
        goals: 1,
        assists: 1,
        shots: 4,
        passes: 67,
        passAccuracy: 91
      },
      {
        name: 'Darwin Núñez',
        team: 'away',
        position: 'PL',
        rating: 7.2,
        goals: 0,
        assists: 0,
        shots: 3,
        passes: 28,
        passAccuracy: 85
      }
    ]
  };

  const tabs = [
    { id: 'overview', name: 'Resumo', icon: 'BarChart3' },
    { id: 'detailed', name: 'Detalhado', icon: 'TrendingUp' },
    { id: 'players', name: 'Jogadores', icon: 'Users' }
  ];

  const StatBar = ({ label, homeValue, awayValue, isPercentage = false }) => {
    const total = homeValue + awayValue;
    const homePercentage = total > 0 ? (homeValue / total) * 100 : 50;
    const awayPercentage = total > 0 ? (awayValue / total) * 100 : 50;

    return (
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm">
          <span className="font-semibold">{homeValue}{isPercentage ? '%' : ''}</span>
          <span className="text-muted-foreground">{label}</span>
          <span className="font-semibold">{awayValue}{isPercentage ? '%' : ''}</span>
        </div>
        
        <div className="flex h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="bg-primary transition-all duration-500"
            style={{ width: `${homePercentage}%` }}
          ></div>
          <div 
            className="bg-secondary transition-all duration-500"
            style={{ width: `${awayPercentage}%` }}
          ></div>
        </div>
      </div>
    );
  };

  const PlayerCard = ({ player }) => (
    <div className="bg-muted/50 rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h4 className="font-semibold text-sm">{player?.name}</h4>
          <span className="text-xs text-muted-foreground">{player?.position}</span>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-primary">{player?.rating}</div>
          <div className="text-xs text-muted-foreground">Rating</div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="text-center">
          <div className="font-semibold">{player?.goals}</div>
          <div className="text-muted-foreground">Golos</div>
        </div>
        <div className="text-center">
          <div className="font-semibold">{player?.assists}</div>
          <div className="text-muted-foreground">Assistências</div>
        </div>
        <div className="text-center">
          <div className="font-semibold">{player?.shots}</div>
          <div className="text-muted-foreground">Remates</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-card border rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center">
          <Icon name="BarChart3" size={20} className="mr-2 text-primary" />
          Estatísticas do Jogo
        </h3>
        
        <div className="flex items-center space-x-1 text-xs text-muted-foreground">
          <Icon name="RefreshCw" size={12} />
          <span>Atualizado há 2 min</span>
        </div>
      </div>
      {/* Tabs */}
      <div className="flex space-x-1 mb-4 bg-muted rounded-lg p-1">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex-1 flex items-center justify-center space-x-1 py-2 px-3 text-sm rounded-md transition-colors ${
              activeTab === tab?.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={14} />
            <span>{tab?.name}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <StatBar 
              label="Posse de Bola" 
              homeValue={matchStats?.overview?.possession?.home} 
              awayValue={matchStats?.overview?.possession?.away} 
              isPercentage={true}
            />
            <StatBar 
              label="Remates" 
              homeValue={matchStats?.overview?.shots?.home} 
              awayValue={matchStats?.overview?.shots?.away}
            />
            <StatBar 
              label="Remates à Baliza" 
              homeValue={matchStats?.overview?.shotsOnTarget?.home} 
              awayValue={matchStats?.overview?.shotsOnTarget?.away}
            />
            <StatBar 
              label="Cantos" 
              homeValue={matchStats?.overview?.corners?.home} 
              awayValue={matchStats?.overview?.corners?.away}
            />
            <StatBar 
              label="Faltas" 
              homeValue={matchStats?.overview?.fouls?.home} 
              awayValue={matchStats?.overview?.fouls?.away}
            />
            
            {/* Cards */}
            <div className="flex justify-between items-center pt-2 border-t">
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-4 bg-warning rounded-sm"></div>
                  <span className="text-sm">{matchStats?.overview?.yellowCards?.home}</span>
                </div>
                {matchStats?.overview?.redCards?.home > 0 && (
                  <div className="flex items-center space-x-1">
                    <div className="w-3 h-4 bg-destructive rounded-sm"></div>
                    <span className="text-sm">{matchStats?.overview?.redCards?.home}</span>
                  </div>
                )}
              </div>
              
              <span className="text-sm text-muted-foreground">Cartões</span>
              
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <span className="text-sm">{matchStats?.overview?.yellowCards?.away}</span>
                  <div className="w-3 h-4 bg-warning rounded-sm"></div>
                </div>
                {matchStats?.overview?.redCards?.away > 0 && (
                  <div className="flex items-center space-x-1">
                    <span className="text-sm">{matchStats?.overview?.redCards?.away}</span>
                    <div className="w-3 h-4 bg-destructive rounded-sm"></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'detailed' && (
          <div className="space-y-4">
            <StatBar 
              label="Passes" 
              homeValue={matchStats?.detailed?.passes?.home} 
              awayValue={matchStats?.detailed?.passes?.away}
            />
            <StatBar 
              label="Precisão de Passe" 
              homeValue={matchStats?.detailed?.passAccuracy?.home} 
              awayValue={matchStats?.detailed?.passAccuracy?.away} 
              isPercentage={true}
            />
            <StatBar 
              label="Cruzamentos" 
              homeValue={matchStats?.detailed?.crosses?.home} 
              awayValue={matchStats?.detailed?.crosses?.away}
            />
            <StatBar 
              label="Desarmes" 
              homeValue={matchStats?.detailed?.tackles?.home} 
              awayValue={matchStats?.detailed?.tackles?.away}
            />
            <StatBar 
              label="Interceções" 
              homeValue={matchStats?.detailed?.interceptions?.home} 
              awayValue={matchStats?.detailed?.interceptions?.away}
            />
            <StatBar 
              label="Foras de Jogo" 
              homeValue={matchStats?.detailed?.offsides?.home} 
              awayValue={matchStats?.detailed?.offsides?.away}
            />
            <StatBar 
              label="Defesas" 
              homeValue={matchStats?.detailed?.saves?.home} 
              awayValue={matchStats?.detailed?.saves?.away}
            />
          </div>
        )}

        {activeTab === 'players' && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-muted-foreground">Melhores Jogadores</h4>
            {matchStats?.players?.map((player, index) => (
              <PlayerCard key={index} player={player} />
            ))}
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="mt-4 pt-4 border-t text-center">
        <button className="text-sm text-primary hover:text-primary/80 transition-colors flex items-center justify-center space-x-1 mx-auto">
          <Icon name="ExternalLink" size={14} />
          <span>Ver Relatório Completo</span>
        </button>
      </div>
    </div>
  );
};

export default MatchStatistics;