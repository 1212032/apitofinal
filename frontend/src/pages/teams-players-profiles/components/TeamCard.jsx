import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TeamCard = ({ team, isPortuguese = false }) => {
  return (
    <div className={`bg-card rounded-lg border p-6 hover:shadow-brand transition-all duration-300 smooth-interaction ${
      isPortuguese ? 'border-secondary/20 bg-gradient-to-br from-card to-secondary/5' : ''
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={team?.logo}
              alt={`${team?.name} logo`}
              className="w-16 h-16 object-contain rounded-lg"
            />
            {isPortuguese && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-secondary rounded-full flex items-center justify-center">
                <Icon name="Star" size={12} color="white" />
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{team?.name}</h3>
            <p className="text-sm text-muted-foreground">{team?.league}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" />
              <span className="text-xs text-muted-foreground">{team?.city}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-brand-primary">{team?.position}º</div>
          <div className="text-xs text-muted-foreground">Posição</div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">{team?.stats?.wins}</div>
          <div className="text-xs text-muted-foreground">Vitórias</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">{team?.stats?.draws}</div>
          <div className="text-xs text-muted-foreground">Empates</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-foreground">{team?.stats?.losses}</div>
          <div className="text-xs text-muted-foreground">Derrotas</div>
        </div>
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="TrendingUp" size={16} color="var(--color-secondary)" />
          <span className="text-sm font-medium text-secondary">Forma: {team?.form}</span>
        </div>
        <div className="text-sm text-muted-foreground">
          {team?.stats?.points} pontos
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={14} color="var(--color-muted-foreground)" />
          <span className="text-xs text-muted-foreground">{team?.squadSize} jogadores</span>
          {team?.portuguesePlayers > 0 && (
            <>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-secondary font-medium">{team?.portuguesePlayers} PT</span>
            </>
          )}
        </div>
        <Link
          to={`/teams-players-profiles/team/${team?.id}`}
          className="text-sm text-primary hover:text-primary/80 font-medium flex items-center space-x-1"
        >
          <span>Ver perfil</span>
          <Icon name="ArrowRight" size={14} />
        </Link>
      </div>
    </div>
  );
};

export default TeamCard;