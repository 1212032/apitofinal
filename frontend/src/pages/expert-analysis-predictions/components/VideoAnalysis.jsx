import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const VideoAnalysis = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videoAnalyses = [
    {
      id: 1,
      title: "Tática do Benfica: Como Roger Schmidt revolucionou o jogo",
      thumbnail: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=225&fit=crop",
      duration: "12:34",
      views: "45.2K",
      expert: "João Pinto",
      expertRole: "Ex-internacional",
      publishedAt: "há 2 dias",
      category: "Análise Tática",
      description: "Análise detalhada das mudanças táticas implementadas por Roger Schmidt no Benfica e como isso afetou o desempenho da equipa."
    },
    {
      id: 2,
      title: "Portugal vs França: Análise pré-jogo e previsões",
      thumbnail: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=225&fit=crop",
      duration: "8:47",
      views: "67.8K",
      expert: "Maria Silva",
      expertRole: "Analista desportiva",
      publishedAt: "há 1 dia",
      category: "Seleção Nacional",
      description: "Prévia completa do jogo entre Portugal e França, incluindo análise das formações prováveis e pontos-chave do confronto."
    },
    {
      id: 3,
      title: "Os melhores jovens talentos da Primeira Liga",
      thumbnail: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=225&fit=crop",
      duration: "15:22",
      views: "23.1K",
      expert: "Carlos Santos",
      expertRole: "Scout profissional",
      publishedAt: "há 3 dias",
      category: "Jovens Talentos",
      description: "Destaque dos jovens jogadores que estão a impressionar na Primeira Liga e podem ser as próximas estrelas do futebol português."
    },
    {
      id: 4,
      title: "Champions League: Análise das hipóteses portuguesas",
      thumbnail: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400&h=225&fit=crop",
      duration: "10:15",
      views: "89.3K",
      expert: "Rui Costa",
      expertRole: "Ex-jogador",
      publishedAt: "há 4 dias",
      category: "Competições Europeias",
      description: "Avaliação das possibilidades do Benfica, Porto e Sporting na Liga dos Campeões desta temporada."
    }
  ];

  const categories = [
    { id: 'all', label: 'Todos', count: videoAnalyses?.length },
    { id: 'tactical', label: 'Análise Tática', count: 1 },
    { id: 'national', label: 'Seleção Nacional', count: 1 },
    { id: 'youth', label: 'Jovens Talentos', count: 1 },
    { id: 'european', label: 'Competições Europeias', count: 1 }
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div className="bg-card rounded-lg border">
      <div className="p-6 border-b">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center">
            <Icon name="Play" size={20} className="mr-2 text-cta" />
            Análises em Vídeo
          </h3>
          <Button variant="outline" size="sm">
            <Icon name="Youtube" size={16} />
            Ver Canal
          </Button>
        </div>

        {/* Category Filter */}
        <div className="flex space-x-2 overflow-x-auto">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-colors ${
                activeCategory === category?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <span>{category?.label}</span>
              <span className="text-xs opacity-75">({category?.count})</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videoAnalyses?.map((video) => (
            <div
              key={video?.id}
              className="group cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative overflow-hidden rounded-lg mb-3">
                <Image
                  src={video?.thumbnail}
                  alt={video?.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                    <Icon name="Play" size={24} className="text-primary ml-1" />
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
                  {video?.duration}
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-cta text-cta-foreground px-2 py-1 rounded text-xs font-medium">
                  {video?.category}
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {video?.title}
                </h4>
                
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {video?.description}
                </p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{video?.expert}</span>
                    <span>•</span>
                    <span>{video?.expertRole}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Icon name="Eye" size={12} />
                      <span>{video?.views}</span>
                    </div>
                    <span>{video?.publishedAt}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex justify-center mt-8">
          <Button variant="outline">
            <Icon name="MoreHorizontal" size={16} />
            Carregar Mais Vídeos
          </Button>
        </div>
      </div>
      {/* Video Modal Placeholder */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">{selectedVideo?.title}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedVideo(null)}
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            
            <div className="p-6">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <Icon name="Play" size={48} className="text-muted-foreground mb-2" />
                  <p className="text-muted-foreground">Vídeo seria reproduzido aqui</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="User" size={16} className="text-muted-foreground" />
                    <span className="font-medium">{selectedVideo?.expert}</span>
                    <span className="text-sm text-muted-foreground">• {selectedVideo?.expertRole}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Eye" size={14} />
                    <span>{selectedVideo?.views} visualizações</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground">{selectedVideo?.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VideoAnalysis;