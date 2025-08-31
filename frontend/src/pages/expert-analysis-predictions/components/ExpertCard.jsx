import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ExpertCard = ({ expert }) => {
  return (
    <div className="bg-card rounded-lg border p-6 hover:shadow-brand transition-all duration-300 smooth-interaction">
      <div className="flex items-start space-x-4">
        <div className="relative">
          <Image
            src={expert?.avatar}
            alt={expert?.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          {expert?.isVerified && (
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
              <Icon name="CheckCircle" size={14} color="white" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="font-semibold text-foreground truncate">{expert?.name}</h3>
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
              {expert?.role}
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {expert?.bio}
          </p>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Icon name="Target" size={12} />
                <span>{expert?.accuracy}% precisão</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="TrendingUp" size={12} />
                <span>{expert?.predictions} previsões</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={12} />
              <span>{expert?.followers} seguidores</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertCard;