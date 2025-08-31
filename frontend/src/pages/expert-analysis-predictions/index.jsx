import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ExpertCard from './components/ExpertCard';
import PredictionCard from './components/PredictionCard';
import AnalysisArticleCard from './components/AnalysisArticleCard';
import PredictionLeague from './components/PredictionLeague';
import TacticalAnalysis from './components/TacticalAnalysis';
import VideoAnalysis from './components/VideoAnalysis';

const ExpertAnalysisPredictions = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  // Mock data for experts
  const experts = [
    {
      id: 1,
      name: "João Pinto",
      role: "Ex-internacional",
      bio: "Ex-jogador da seleção portuguesa com mais de 200 jogos na Primeira Liga. Especialista em análise tática.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      isVerified: true,
      accuracy: 78,
      predictions: 156,
      followers: "12.4K"
    },
    {
      id: 2,
      name: "Maria Silva",
      role: "Jornalista desportiva",
      bio: "Jornalista com 15 anos de experiência cobrindo futebol português. Especialista em mercado de transferências.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      isVerified: true,
      accuracy: 82,
      predictions: 203,
      followers: "18.7K"
    },
    {
      id: 3,
      name: "Carlos Santos",
      role: "Analista estatístico",
      bio: "Doutor em estatística aplicada ao desporto. Desenvolve modelos preditivos para competições europeias.",
      avatar: "https://randomuser.me/api/portraits/men/56.jpg",
      isVerified: true,
      accuracy: 85,
      predictions: 89,
      followers: "8.9K"
    },
    {
      id: 4,
      name: "Rui Costa",
      role: "Ex-treinador",
      bio: "Ex-treinador com passagens por equipas da Primeira Liga. Especialista em análise tática e desenvolvimento de jovens.",
      avatar: "https://randomuser.me/api/portraits/men/78.jpg",
      isVerified: true,
      accuracy: 76,
      predictions: 134,
      followers: "15.2K"
    }
  ];

  // Mock data for predictions
  const predictions = [
    {
      id: 1,
      homeTeam: {
        name: "Benfica",
        logo: "https://logos-world.net/wp-content/uploads/2020/06/Benfica-Logo.png"
      },
      awayTeam: {
        name: "Porto",
        logo: "https://logos-world.net/wp-content/uploads/2020/06/FC-Porto-Logo.png"
      },
      predictedScore: { home: 2, away: 1 },
      confidence: 78,
      matchDate: "31 Ago, 20:30",
      expert: "João Pinto",
      timeAgo: "há 2 horas",
      analysis: `O Benfica chega a este clássico com uma forma impressionante, tendo vencido os últimos 4 jogos em casa.\nA ausência de Otávio no Porto pode ser determinante, especialmente na criação de jogo.\nEspero um jogo intenso com o Benfica a aproveitar o fator casa para conquistar os 3 pontos.`
    },
    {
      id: 2,
      homeTeam: {
        name: "Sporting",
        logo: "https://logos-world.net/wp-content/uploads/2020/06/Sporting-CP-Logo.png"
      },
      awayTeam: {
        name: "Braga",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/34/SC_Braga_logo.svg/1200px-SC_Braga_logo.svg.png"
      },
      predictedScore: { home: 1, away: 1 },
      confidence: 65,
      matchDate: "1 Set, 18:00",
      expert: "Maria Silva",
      timeAgo: "há 4 horas",
      analysis: `Dois estilos de jogo muito diferentes neste confronto. O Sporting prefere um jogo mais direto enquanto o Braga aposta na posse de bola.\nA experiência europeia recente do Braga pode ser um fator importante.\nPrevejo um empate justo entre duas equipas muito equilibradas.`
    },
    {
      id: 3,
      homeTeam: {
        name: "Vitória SC",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7c/Vit%C3%B3ria_de_Guimar%C3%A3es.svg/1200px-Vit%C3%B3ria_de_Guimar%C3%A3es.svg.png"
      },
      awayTeam: {
        name: "Gil Vicente",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/9a/Gil_Vicente_FC.svg/1200px-Gil_Vicente_FC.svg.png"
      },
      predictedScore: { home: 2, away: 0 },
      confidence: 72,
      matchDate: "2 Set, 15:30",
      expert: "Carlos Santos",
      timeAgo: "há 6 horas",
      analysis: `O Vitória tem mostrado uma consistência impressionante em casa esta temporada.\nO Gil Vicente tem dificuldades contra equipas que pressionam alto, como é o caso dos vimaranenses.\nEstatisticamente, o Vitória tem 73% de probabilidade de vencer este jogo.`
    }
  ];

  // Mock data for analysis articles
  const analysisArticles = [
    {
      id: 1,
      title: "A revolução tática de Roger Schmidt no Benfica: Como o pressing alto mudou tudo",
      excerpt: "Análise detalhada das mudanças implementadas pelo treinador alemão e o impacto no rendimento da equipa encarnada.",
      featuredImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=400&fit=crop",
      thumbnail: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200&h=150&fit=crop",
      category: "Análise Tática",
      author: {
        name: "João Pinto",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      publishedAt: "há 2 dias",
      readTime: 8,
      views: "12.4K",
      comments: 47
    },
    {
      id: 2,
      title: "Portugal na Nations League: Análise das convocatórias de Roberto Martínez",
      excerpt: "Avaliação das escolhas do selecionador para os próximos jogos da Liga das Nações.",
      thumbnail: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&h=150&fit=crop",
      category: "Seleção Nacional",
      author: {
        name: "Maria Silva",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg"
      },
      publishedAt: "há 1 dia",
      readTime: 6,
      views: "8.7K",
      comments: 23
    },
    {
      id: 3,
      title: "Mercado de transferências: Os reforços que podem mudar a Primeira Liga",
      excerpt: "Análise dos principais reforços da janela de transferências e o seu impacto esperado.",
      thumbnail: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=200&h=150&fit=crop",
      category: "Mercado",
      author: {
        name: "Carlos Santos",
        avatar: "https://randomuser.me/api/portraits/men/56.jpg"
      },
      publishedAt: "há 3 dias",
      readTime: 10,
      views: "15.2K",
      comments: 89
    },
    {
      id: 4,
      title: "Champions League: As hipóteses reais dos clubes portugueses",
      excerpt: "Avaliação estatística das possibilidades de Benfica, Porto e Sporting na Liga dos Campeões.",
      thumbnail: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=200&h=150&fit=crop",
      category: "Europa",
      author: {
        name: "Rui Costa",
        avatar: "https://randomuser.me/api/portraits/men/78.jpg"
      },
      publishedAt: "há 4 dias",
      readTime: 12,
      views: "22.1K",
      comments: 156
    }
  ];

  const filterOptions = [
    { id: 'all', label: 'Todos', icon: 'Grid3X3' },
    { id: 'predictions', label: 'Previsões', icon: 'Target' },
    { id: 'analysis', label: 'Análises', icon: 'FileText' },
    { id: 'tactical', label: 'Tático', icon: 'Zap' },
    { id: 'video', label: 'Vídeos', icon: 'Play' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Análise de Especialistas & Previsões - ApitoFinal</title>
        <meta name="description" content="Análises especializadas, previsões e comentários de especialistas sobre futebol português. Liga de previsões, análises táticas e conteúdo exclusivo." />
      </Helmet>
      <Header />
      <main className="container-brand py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Brain" size={16} />
            <span>Centro de Análise Especializada</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Análise de <span className="text-primary">Especialistas</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Previsões fundamentadas, análises táticas profundas e comentários de ex-jogadores e jornalistas especializados em futebol português
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center space-x-2 bg-card border rounded-lg px-4 py-2">
              <Icon name="Users" size={16} className="text-secondary" />
              <span className="text-sm font-medium">47 Especialistas</span>
            </div>
            <div className="flex items-center space-x-2 bg-card border rounded-lg px-4 py-2">
              <Icon name="Target" size={16} className="text-accent" />
              <span className="text-sm font-medium">78% Precisão Média</span>
            </div>
            <div className="flex items-center space-x-2 bg-card border rounded-lg px-4 py-2">
              <Icon name="TrendingUp" size={16} className="text-primary" />
              <span className="text-sm font-medium">2.3K Previsões/mês</span>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filterOptions?.map((option) => (
            <button
              key={option?.id}
              onClick={() => setActiveFilter(option?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeFilter === option?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card border text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={option?.icon} size={16} />
              <span>{option?.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured Analysis */}
            {(activeFilter === 'all' || activeFilter === 'analysis') && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground flex items-center">
                    <Icon name="Star" size={24} className="mr-2 text-accent" />
                    Análise em Destaque
                  </h2>
                  <Button variant="outline" size="sm">
                    Ver Todas
                    <Icon name="ArrowRight" size={14} />
                  </Button>
                </div>
                
                <AnalysisArticleCard article={analysisArticles?.[0]} featured={true} />
              </section>
            )}

            {/* Latest Predictions */}
            {(activeFilter === 'all' || activeFilter === 'predictions') && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground flex items-center">
                    <Icon name="Target" size={24} className="mr-2 text-secondary" />
                    Previsões Recentes
                  </h2>
                  <Button variant="outline" size="sm">
                    Todas as Previsões
                    <Icon name="ArrowRight" size={14} />
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {predictions?.slice(0, 4)?.map((prediction) => (
                    <PredictionCard key={prediction?.id} prediction={prediction} />
                  ))}
                </div>
              </section>
            )}

            {/* Tactical Analysis */}
            {(activeFilter === 'all' || activeFilter === 'tactical') && (
              <section>
                <TacticalAnalysis />
              </section>
            )}

            {/* Video Analysis */}
            {(activeFilter === 'all' || activeFilter === 'video') && (
              <section>
                <VideoAnalysis />
              </section>
            )}

            {/* Analysis Articles Grid */}
            {(activeFilter === 'all' || activeFilter === 'analysis') && (
              <section>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-foreground flex items-center">
                    <Icon name="FileText" size={24} className="mr-2 text-primary" />
                    Artigos de Análise
                  </h2>
                </div>
                
                <div className="space-y-4">
                  {analysisArticles?.slice(1)?.map((article) => (
                    <AnalysisArticleCard key={article?.id} article={article} />
                  ))}
                </div>
              </section>
            )}

            {/* Expert Profiles */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground flex items-center">
                  <Icon name="Users" size={24} className="mr-2 text-trust-builder" />
                  Os Nossos Especialistas
                </h2>
                <Button variant="outline" size="sm">
                  Ver Todos
                  <Icon name="ArrowRight" size={14} />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {experts?.map((expert) => (
                  <ExpertCard key={expert?.id} expert={expert} />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Prediction League */}
            <PredictionLeague />

            {/* Quick Stats */}
            <div className="bg-card rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="BarChart3" size={20} className="mr-2 text-primary" />
                Estatísticas Rápidas
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Previsões esta semana</span>
                  <span className="font-semibold text-foreground">127</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Precisão média</span>
                  <span className="font-semibold text-secondary">78.4%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Especialistas ativos</span>
                  <span className="font-semibold text-foreground">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Artigos publicados</span>
                  <span className="font-semibold text-foreground">156</span>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-gradient-live text-white rounded-lg p-6">
              <div className="text-center">
                <Icon name="Mail" size={32} className="mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">Newsletter Especializada</h3>
                <p className="text-sm opacity-90 mb-4">
                  Recebe as melhores análises e previsões diretamente no teu email
                </p>
                <Button variant="secondary" size="sm" fullWidth>
                  <Icon name="Mail" size={16} />
                  Subscrever Grátis
                </Button>
              </div>
            </div>

            {/* Trending Topics */}
            <div className="bg-card rounded-lg border p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="TrendingUp" size={20} className="mr-2 text-accent" />
                Tópicos em Alta
              </h3>
              
              <div className="space-y-3">
                {[
                  { topic: "Tática do Benfica", mentions: 47 },
                  { topic: "Convocatórias Portugal", mentions: 32 },
                  { topic: "Mercado de Inverno", mentions: 28 },
                  { topic: "Champions League", mentions: 24 },
                  { topic: "Jovens Talentos", mentions: 19 }
                ]?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{item?.topic}</span>
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">
                      {item?.mentions}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t mt-16">
        <div className="container-brand py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>&copy; {new Date()?.getFullYear()} ApitoFinal. Todos os direitos reservados.</p>
            <p className="mt-2">Análises especializadas para adeptos apaixonados</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ExpertAnalysisPredictions;