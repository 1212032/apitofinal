import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { Link } from 'react-router-dom';

const FeaturedSection = ({ title, items, type = 'team' }) => {
  return (
    <div className="bg-card rounded-lg border p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center space-x-2">
          <Icon name="Star" size={24} color="var(--color-accent)" />
          <span>{title}</span>
        </h2>
        <Link
          to={`/teams-players-profiles/${type}s`}
          className="text-sm text-primary hover:text-primary/80 font-medium flex items-center space-x-1"
        >
          <span>Ver todos</span>
          <Icon name="ArrowRight" size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items?.map((item, index) => (
          <div key={index} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="relative">
              <Image
                src={type === 'team' ? item?.logo : item?.photo}
                alt={`${item?.name} ${type === 'team' ? 'logo' : 'photo'}`}
                className={`w-12 h-12 object-${type === 'team' ? 'contain' : 'cover'} ${type === 'player' ? 'rounded-full' : 'rounded-lg'}`}
              />
              {item?.isPortuguese && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full flex items-center justify-center">
                  <Icon name={type === 'team' ? 'Star' : 'Flag'} size={10} color="white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground">{item?.name}</h3>
              <p className="text-sm text-muted-foreground">
                {type === 'team' ? item?.league : item?.team}
              </p>
              {type === 'player' && (
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                    {item?.position}
                  </span>
                  <span className="text-xs text-muted-foreground">#{item?.number}</span>
                </div>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-brand-primary">
                {type === 'team' ? `${item?.position}º` : item?.rating}
              </div>
              <div className="text-xs text-muted-foreground">
                {type === 'team' ? 'Posição' : 'Rating'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedSection;