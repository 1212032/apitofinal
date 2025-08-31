import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const PortugueseArchive = () => {
  const [selectedLegend, setSelectedLegend] = useState('eusebio');

  const legends = [
    {
      id: 'eusebio',
      name: 'Eusébio',
      nickname: 'Pantera Negra',
      period: '1961-1979',
      position: 'Avançado',
      image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=300&h=300&fit=crop&crop=face',
      achievements: [
        'Bola de Ouro 1965',
        'Bota de Ouro Europeia 1968, 1973',
        '11 Campeonatos Nacionais',
        '5 Taças de Portugal',
        'Taça dos Campeões Europeus 1962'
      ],
      careerStats: {
        jogos: 614,
        golos: 473,
        selecao: { jogos: 64, golos: 41 },
        clubes: ['Benfica', 'Boston Minutemen', 'Monterrey', 'Beira-Mar']
      },
      timeline: [
        { year: 1961, event: 'Estreia no Benfica', type: 'debut' },
        { year: 1962, event: 'Taça dos Campeões Europeus', type: 'trophy' },
        { year: 1965, event: 'Bola de Ouro', type: 'award' },
        { year: 1966, event: 'Mundial Inglaterra - Bota de Ouro', type: 'international' },
        { year: 1973, event: 'Última Bota de Ouro', type: 'award' },
        { year: 1979, event: 'Retirada do futebol', type: 'retirement' }
      ]
    },
    {
      id: 'figo',
      name: 'Luís Figo',
      nickname: 'O Mágico',
      period: '1989-2009',
      position: 'Extremo',
      image: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?w=300&h=300&fit=crop&crop=face',
      achievements: [
        'Bola de Ouro 2000',
        'FIFA World Player 2001',
        '2 La Liga (Barcelona)',
        '4 La Liga (Real Madrid)',
        '4 Serie A (Inter de Milão)'
      ],
      careerStats: {
        jogos: 706,
        golos: 127,
        selecao: { jogos: 127, golos: 32 },
        clubes: ['Sporting', 'Barcelona', 'Real Madrid', 'Inter de Milão']
      },
      timeline: [
        { year: 1989, event: 'Estreia no Sporting', type: 'debut' },
        { year: 1995, event: 'Transferência para Barcelona', type: 'transfer' },
        { year: 2000, event: 'Bola de Ouro', type: 'award' },
        { year: 2000, event: 'Transferência para Real Madrid', type: 'transfer' },
        { year: 2005, event: 'Transferência para Inter', type: 'transfer' },
        { year: 2009, event: 'Retirada do futebol', type: 'retirement' }
      ]
    },
    {
      id: 'ronaldo',
      name: 'Cristiano Ronaldo',
      nickname: 'CR7',
      period: '2002-presente',
      position: 'Extremo/Avançado',
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop&crop=face',
      achievements: [
        '5 Bolas de Ouro',
        '4 Botas de Ouro Europeias',
        '5 Liga dos Campeões',
        'Euro 2016, Liga das Nações 2019',
        'Melhor Marcador de Sempre'
      ],
      careerStats: {
        jogos: 1180,
        golos: 895,
        selecao: { jogos: 206, golos: 130 },
        clubes: ['Sporting', 'Manchester United', 'Real Madrid', 'Juventus', 'Al Nassr']
      },
      timeline: [
        { year: 2002, event: 'Estreia no Sporting', type: 'debut' },
        { year: 2003, event: 'Transferência para Manchester United', type: 'transfer' },
        { year: 2008, event: 'Primeira Bola de Ouro', type: 'award' },
        { year: 2009, event: 'Transferência para Real Madrid', type: 'transfer' },
        { year: 2016, event: 'Euro 2016 - Campeão Europeu', type: 'international' },
        { year: 2023, event: 'Transferência para Al Nassr', type: 'transfer' }
      ]
    }
  ];

  const selectedLegendData = legends?.find(legend => legend?.id === selectedLegend);

  const getTimelineIcon = (type) => {
    switch (type) {
      case 'debut': return 'Play';
      case 'transfer': return 'ArrowRight';
      case 'award': return 'Award';
      case 'trophy': return 'Trophy';
      case 'international': return 'Flag';
      case 'retirement': return 'Square';
      default: return 'Circle';
    }
  };

  const getTimelineColor = (type) => {
    switch (type) {
      case 'debut': return 'text-secondary';
      case 'transfer': return 'text-primary';
      case 'award': return 'text-accent';
      case 'trophy': return 'text-warning';
      case 'international': return 'text-error';
      case 'retirement': return 'text-muted-foreground';
      default: return 'text-foreground';
    }
  };

  return (
    <div className="card-elevated p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="space-y-1 mb-4 lg:mb-0">
          <h3 className="text-lg font-semibold text-foreground">
            Arquivo Português
          </h3>
          <p className="text-sm text-muted-foreground">
            Celebrando as lendas do futebol português
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          iconName="ExternalLink"
          iconPosition="left"
        >
          Ver Arquivo Completo
        </Button>
      </div>
      {/* Legend Selection */}
      <div className="flex flex-wrap gap-2 mb-8">
        {legends?.map((legend) => (
          <Button
            key={legend?.id}
            variant={selectedLegend === legend?.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedLegend(legend?.id)}
            className="flex-shrink-0"
          >
            {legend?.name}
          </Button>
        ))}
      </div>
      {selectedLegendData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Player Profile */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-live rounded-lg p-6 text-white mb-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20">
                  <Image
                    src={selectedLegendData?.image}
                    alt={selectedLegendData?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-bold">{selectedLegendData?.name}</h4>
                  <p className="text-white/80 text-sm">{selectedLegendData?.nickname}</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/80">Período:</span>
                  <span>{selectedLegendData?.period}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Posição:</span>
                  <span>{selectedLegendData?.position}</span>
                </div>
              </div>
            </div>

            {/* Career Stats */}
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-semibold text-foreground mb-4">Estatísticas de Carreira</h5>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jogos Totais:</span>
                  <span className="font-semibold">{selectedLegendData?.careerStats?.jogos}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Golos Totais:</span>
                  <span className="font-semibold">{selectedLegendData?.careerStats?.golos}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between mb-1">
                    <span className="text-muted-foreground">Seleção:</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>{selectedLegendData?.careerStats?.selecao?.jogos} jogos</span>
                    <span>{selectedLegendData?.careerStats?.selecao?.golos} golos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline & Achievements */}
          <div className="lg:col-span-2 space-y-6">
            {/* Achievements */}
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-semibold text-foreground mb-4">Principais Conquistas</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedLegendData?.achievements?.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Icon name="Trophy" size={16} className="text-accent flex-shrink-0" />
                    <span className="text-sm text-foreground">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Timeline */}
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-semibold text-foreground mb-4">Cronologia da Carreira</h5>
              <div className="space-y-4">
                {selectedLegendData?.timeline?.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 ${getTimelineColor(event?.type)}`}>
                      <Icon name={getTimelineIcon(event?.type)} size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-foreground">{event?.year}</span>
                        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                        <span className="text-sm text-muted-foreground capitalize">{event?.type}</span>
                      </div>
                      <p className="text-sm text-foreground">{event?.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clubs */}
            <div className="bg-surface rounded-lg p-4">
              <h5 className="font-semibold text-foreground mb-4">Clubes</h5>
              <div className="flex flex-wrap gap-2">
                {selectedLegendData?.careerStats?.clubes?.map((club, index) => (
                  <div key={index} className="bg-muted px-3 py-1 rounded-full text-sm text-foreground">
                    {club}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="mt-8 pt-6 border-t">
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="BookOpen" size={20} className="text-primary mt-0.5" />
            <div>
              <h5 className="font-medium text-primary mb-2">Legado Português</h5>
              <p className="text-sm text-muted-foreground">
                Estes jogadores não apenas marcaram golos, mas também marcaram gerações. 
                O seu legado transcende os números, inspirando milhões de jovens portugueses 
                a sonhar com o futebol e a representar Portugal com orgulho no mundo inteiro.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortugueseArchive;