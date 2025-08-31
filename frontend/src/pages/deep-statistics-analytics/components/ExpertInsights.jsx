import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ExpertInsights = () => {
  const [selectedInsight, setSelectedInsight] = useState(0);

  const insights = [
    {
      id: 1,
      title: "A Evolução Tática da Primeira Liga",
      author: "João Santos",
      role: "Analista Tático",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      publishedAt: "2025-08-29",
      readTime: "5 min",
      category: "Análise Tática",
      content: `A Primeira Liga portuguesa tem assistido a uma revolução tática notável na época 2024/25. Os dados revelam um aumento de 23% na utilização de formações assimétricas, com especial destaque para o 3-4-2-1 adaptativo.\n\nO Sporting CP lidera esta tendência com uma posse de bola média de 64.2%, mas o mais interessante é como os clubes menores estão a adaptar-se. O Famalicão, por exemplo, aumentou a sua eficácia defensiva em 18% através de um pressing coordenado que força erros no terço médio.\n\nEsta evolução não é apenas estética - os números mostram que as equipas que adoptaram estas novas abordagens têm uma média de 1.4 golos por jogo, comparado com 1.1 das equipas mais conservadoras.`,
      tags: ["Tática", "Primeira Liga", "Evolução"],
      likes: 247,
      comments: 34,
      shares: 18
    },
    {
      id: 2,
      title: "O Renascimento dos Extremos Portugueses",
      author: "Maria Oliveira",
      role: "Especialista em Futebol Jovem",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      publishedAt: "2025-08-28",
      readTime: "7 min",
      category: "Desenvolvimento",
      content: `Portugal está a viver um momento dourado na formação de extremos. Rafael Leão, Pedro Neto, e agora uma nova geração liderada por Fábio Silva estão a redefinir o que significa jogar nas alas.\n\nOs dados das academias portuguesas mostram um aumento de 34% no número de jovens especializados em posições de extremo nos últimos três anos. Mais impressionante ainda: 78% destes jogadores demonstram capacidade ambidestra, uma característica que se tornou essencial no futebol moderno.\n\nA influência de Cristiano Ronaldo é evidente, mas a metodologia portuguesa evoluiu. Os jovens extremos portugueses completam em média 4.7 dribles por jogo nas categorias de formação, comparado com 3.1 da média europeia.`,
      tags: ["Formação", "Extremos", "Juventude"],
      likes: 189,
      comments: 28,
      shares: 15
    },
    {
      id: 3,
      title: "Estatísticas que Mentem: O Caso dos Médios Defensivos",
      author: "Carlos Ferreira",
      role: "Data Scientist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      publishedAt: "2025-08-27",
      readTime: "6 min",
      category: "Análise de Dados",
      content: `Nem sempre os números contam a história completa. Analisando os médios defensivos da Primeira Liga, descobrimos que os jogadores com mais desarmes por jogo não são necessariamente os mais eficazes.\n\nJoão Palhinha, antes da sua transferência, tinha apenas 3.2 desarmes por jogo, mas uma taxa de sucesso de 89%. Compare com jogadores que fazem 5+ desarmes mas com apenas 67% de eficácia. A diferença? Posicionamento inteligente vs. reatividade.\n\nOs dados avançados revelam que os melhores médios defensivos portugueses antecipam o jogo 2.3 segundos antes dos seus pares, resultando em menos necessidade de desarmes físicos mas maior controlo do jogo.`,
      tags: ["Análise", "Médios", "Eficácia"],
      likes: 156,
      comments: 42,
      shares: 23
    }
  ];

  const categories = [
    { name: 'Todas', count: 156 },
    { name: 'Análise Tática', count: 45 },
    { name: 'Desenvolvimento', count: 32 },
    { name: 'Análise de Dados', count: 28 },
    { name: 'Internacional', count: 51 }
  ];

  const currentInsight = insights?.[selectedInsight];

  return (
    <div className="card-elevated p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="space-y-1 mb-4 lg:mb-0">
          <h3 className="text-lg font-semibold text-foreground">
            Análises de Especialistas
          </h3>
          <p className="text-sm text-muted-foreground">
            Perspetivas portuguesas sobre as estatísticas do futebol
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          iconName="PenTool"
          iconPosition="left"
        >
          Contribuir Análise
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories & Insights List */}
        <div className="lg:col-span-1 space-y-4">
          {/* Categories */}
          <div className="bg-surface rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-3">Categorias</h4>
            <div className="space-y-2">
              {categories?.map((category, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
                    {category?.name}
                  </span>
                  <span className="text-xs bg-muted px-2 py-1 rounded-full">
                    {category?.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Insights List */}
          <div className="space-y-3">
            {insights?.map((insight, index) => (
              <div
                key={insight?.id}
                onClick={() => setSelectedInsight(index)}
                className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedInsight === index
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface hover:bg-muted'
                }`}
              >
                <h5 className="font-medium text-sm mb-1 line-clamp-2">
                  {insight?.title}
                </h5>
                <div className="flex items-center space-x-2 text-xs opacity-80">
                  <span>{insight?.author}</span>
                  <div className="w-1 h-1 bg-current rounded-full"></div>
                  <span>{insight?.readTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <article className="bg-surface rounded-lg p-6">
            {/* Article Header */}
            <div className="mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                  {currentInsight?.category}
                </span>
                {currentInsight?.tags?.map((tag, index) => (
                  <span key={index} className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-foreground mb-4">
                {currentInsight?.title}
              </h2>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <Image
                      src={currentInsight?.avatar}
                      alt={currentInsight?.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{currentInsight?.author}</div>
                    <div className="text-sm text-muted-foreground">{currentInsight?.role}</div>
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  {new Date(currentInsight.publishedAt)?.toLocaleDateString('pt-PT', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })} • {currentInsight?.readTime} de leitura
                </div>
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-sm max-w-none mb-6">
              {currentInsight?.content?.split('\n\n')?.map((paragraph, index) => (
                <p key={index} className="text-foreground leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Article Actions */}
            <div className="flex items-center justify-between pt-6 border-t">
              <div className="flex items-center space-x-6">
                <button className="flex items-center space-x-2 text-muted-foreground hover:text-secondary transition-colors">
                  <Icon name="Heart" size={18} />
                  <span className="text-sm">{currentInsight?.likes}</span>
                </button>
                
                <button className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors">
                  <Icon name="MessageCircle" size={18} />
                  <span className="text-sm">{currentInsight?.comments}</span>
                </button>
                
                <button className="flex items-center space-x-2 text-muted-foreground hover:text-accent transition-colors">
                  <Icon name="Share2" size={18} />
                  <span className="text-sm">{currentInsight?.shares}</span>
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Bookmark"
                  iconPosition="left"
                >
                  Guardar
                </Button>
                
                <Button
                  variant="default"
                  size="sm"
                  iconName="Share"
                  iconPosition="left"
                >
                  Partilhar
                </Button>
              </div>
            </div>
          </article>

          {/* Related Insights */}
          <div className="mt-6">
            <h4 className="font-medium text-foreground mb-4">Análises Relacionadas</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights?.filter((_, index) => index !== selectedInsight)?.slice(0, 2)?.map((insight) => (
                <div key={insight?.id} className="bg-surface rounded-lg p-4 hover:shadow-brand transition-all duration-200 cursor-pointer">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <Image
                        src={insight?.avatar}
                        alt={insight?.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">{insight?.author}</div>
                      <div className="text-xs text-muted-foreground">{insight?.readTime}</div>
                    </div>
                  </div>
                  <h5 className="font-medium text-foreground mb-2 line-clamp-2">
                    {insight?.title}
                  </h5>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Icon name="Heart" size={12} />
                      <span>{insight?.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="MessageCircle" size={12} />
                      <span>{insight?.comments}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertInsights;