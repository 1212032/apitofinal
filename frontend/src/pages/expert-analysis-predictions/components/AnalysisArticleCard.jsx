import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalysisArticleCard = ({ article, featured = false }) => {
  if (featured) {
    return (
      <div className="bg-card rounded-lg border overflow-hidden hover:shadow-brand transition-all duration-300">
        <div className="relative">
          <Image
            src={article?.featuredImage}
            alt={article?.title}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
              {article?.category}
            </span>
          </div>
          <div className="absolute bottom-4 right-4">
            <div className="bg-black/70 text-white px-2 py-1 rounded text-xs">
              {article?.readTime} min
            </div>
          </div>
        </div>
        <div className="p-6">
          <h2 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
            {article?.title}
          </h2>
          
          <p className="text-muted-foreground mb-4 line-clamp-3">
            {article?.excerpt}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image
                src={article?.author?.avatar}
                alt={article?.author?.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div>
                <div className="text-sm font-medium text-foreground">{article?.author?.name}</div>
                <div className="text-xs text-muted-foreground">{article?.publishedAt}</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Icon name="Eye" size={12} />
                <span>{article?.views}</span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Icon name="MessageCircle" size={12} />
                <span>{article?.comments}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border p-4 hover:shadow-brand transition-all duration-300">
      <div className="flex space-x-4">
        <Image
          src={article?.thumbnail}
          alt={article?.title}
          className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
              {article?.category}
            </span>
            <span className="text-xs text-muted-foreground">{article?.readTime} min</span>
          </div>
          
          <h3 className="font-semibold text-foreground mb-2 line-clamp-2 text-sm">
            {article?.title}
          </h3>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <span>{article?.author?.name}</span>
              <span>•</span>
              <span>{article?.publishedAt}</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <Icon name="Eye" size={12} />
                <span>{article?.views}</span>
              </div>
              <Button variant="ghost" size="sm">
                <Icon name="ExternalLink" size={12} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisArticleCard;