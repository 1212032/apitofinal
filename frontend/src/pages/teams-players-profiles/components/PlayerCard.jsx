import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PlayerCard = ({ player, isPortuguese = false }) => {
  const getPositionColor = (position) => {
    switch (position) {
      case 'GR': return 'bg-yellow-100 text-yellow-800';
      case 'DEF': return 'bg-blue-100 text-blue-800';
      case 'MED': return 'bg-green-100 text-green-800';
      case 'ATA': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={`bg-card rounded-lg border p-6 hover:shadow-brand transition-all duration-300 smooth-interaction ${
      isPortuguese ? 'border-secondary/20 bg-gradient-to-br from-card to-secondary/5' : ''
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={player?.photo}
              alt={`${player?.name} photo`}
              className="w-16 h-16 object-cover rounded-full"
            />
            {isPortuguese && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-secondary rounded-full flex items-center justify-center">
                <Icon name="Flag" size={12} color="white" />
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{player?.name}</h3>
            <p className="text-sm text-muted-foreground">{player?.team}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPositionColor(player?.position)}`}>
                {player?.position}
              </span>
              <span className="text-xs text-muted-foreground">#{player?.number}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-brand-primary">{player?.rating}</div>
          <div className="text-xs text-muted-foreground">Rating</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-sm font-medium text-foreground">{player?.stats?.goals}</div>
          <div className="text-xs text-muted-foreground">Golos</div>
        </div>
        <div>
          <div className="text-sm font-medium text-foreground">{player?.stats?.assists}</div>
          <div className="text-xs text-muted-foreground">Assistências</div>
        </div>
        <div>
          <div className="text-sm font-medium text-foreground">{player?.stats?.matches}</div>
          <div className="text-xs text-muted-foreground">Jogos</div>
        </div>
        <div>
          <div className="text-sm font-medium text-foreground">{player?.stats?.minutes}</div>
          <div className="text-xs text-muted-foreground">Minutos</div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={14} color="var(--color-muted-foreground)" />
          <span className="text-xs text-muted-foreground">{player?.age} anos</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Euro" size={14} color="var(--color-muted-foreground)" />
          <span className="text-xs text-muted-foreground">{player?.marketValue}</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Trophy" size={14} color="var(--color-accent)" />
          <span className="text-xs text-muted-foreground">{player?.caps} internacionalizações</span>
        </div>
        <Link
          to={`/teams-players-profiles/player/${player?.id}`}
          className="text-sm text-primary hover:text-primary/80 font-medium flex items-center space-x-1"
        >
          <span>Ver perfil</span>
          <Icon name="ArrowRight" size={14} />
        </Link>
      </div>
    </div>
  );
};

export default PlayerCard;