import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { Link } from 'react-router-dom';

const RecentNews = ({ news }) => {
  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const newsDate = new Date(timestamp);
    const diffInHours = Math.floor((now - newsDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Há poucos minutos';
    if (diffInHours < 24) return `Há ${diffInHours}h`;
    return `Há ${Math.floor(diffInHours / 24)} dias`;
  };

  return (
    <div className="bg-card rounded-lg border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground flex items-center space-x-2">
          <Icon name="Newspaper" size={24} color="var(--color-primary)" />
          <span>Notícias Recentes</span>
        </h2>
        <Link
          to="/news"
          className="text-sm text-primary hover:text-primary/80 font-medium flex items-center space-x-1"
        >
          <span>Ver todas</span>
          <Icon name="ArrowRight" size={14} />
        </Link>
      </div>
      <div className="space-y-4">
        {news?.map((article, index) => (
          <div key={index} className="flex space-x-4 p-4 hover:bg-muted/30 rounded-lg transition-colors cursor-pointer">
            <Image
              src={article?.image}
              alt={article?.title}
              className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
            />
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
                  {article?.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  {getTimeAgo(article?.timestamp)}
                </span>
              </div>
              <h3 className="font-medium text-foreground mb-2 line-clamp-2">
                {article?.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {article?.excerpt}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground">
                  Por {article?.author}
                </span>
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Eye" size={12} />
                    <span>{article?.views}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="MessageCircle" size={12} />
                    <span>{article?.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentNews;