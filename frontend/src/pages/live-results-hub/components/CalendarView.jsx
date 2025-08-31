import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalendarView = ({ onDateSelect, selectedDate }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState('week'); // 'week' or 'month'

  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek?.setDate(today?.getDate() - today?.getDay());

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  // Mock match data for calendar
  const matchDays = {
    '2025-08-30': { count: 12, importance: 'high', hasLive: true },
    '2025-08-31': { count: 8, importance: 'medium', hasLive: false },
    '2025-09-01': { count: 15, importance: 'high', hasLive: true },
    '2025-09-02': { count: 6, importance: 'low', hasLive: false },
    '2025-09-03': { count: 10, importance: 'medium', hasLive: false },
    '2025-09-04': { count: 18, importance: 'high', hasLive: true },
    '2025-09-05': { count: 14, importance: 'high', hasLive: true }
  };

  const getWeekDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date?.setDate(startOfWeek?.getDate() + i);
      dates?.push(date);
    }
    return dates;
  };

  const formatDateKey = (date) => {
    return date?.toISOString()?.split('T')?.[0];
  };

  const isToday = (date) => {
    return date?.toDateString() === today?.toDateString();
  };

  const isSelected = (date) => {
    return selectedDate && date?.toDateString() === selectedDate?.toDateString();
  };

  const getImportanceColor = (importance) => {
    switch (importance) {
      case 'high': return 'bg-secondary text-white';
      case 'medium': return 'bg-accent text-accent-foreground';
      case 'low': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const navigateWeek = (direction) => {
    const newDate = new Date(startOfWeek);
    newDate?.setDate(startOfWeek?.getDate() + (direction * 7));
    setCurrentMonth(newDate);
  };

  return (
    <div className="bg-card border rounded-lg p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold">Calendário de Jogos</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* View Mode Toggle */}
          <div className="flex bg-muted rounded-md p-1">
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                viewMode === 'week' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Semana
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                viewMode === 'month' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Mês
            </button>
          </div>

          {/* Navigation */}
          <div className="flex space-x-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek(-1)}
              iconName="ChevronLeft"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek(1)}
              iconName="ChevronRight"
            />
          </div>
        </div>
      </div>
      {/* Week View */}
      {viewMode === 'week' && (
        <div>
          <div className="text-center mb-4">
            <h4 className="text-sm font-medium text-muted-foreground">
              {months?.[currentMonth?.getMonth()]} {currentMonth?.getFullYear()}
            </h4>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {getWeekDates()?.map((date, index) => {
              const dateKey = formatDateKey(date);
              const matchData = matchDays?.[dateKey];
              
              return (
                <div key={index} className="text-center">
                  <div className="text-xs text-muted-foreground mb-1">
                    {weekDays?.[date?.getDay()]}
                  </div>
                  <button
                    onClick={() => onDateSelect(date)}
                    className={`w-full p-2 rounded-lg transition-all hover:scale-105 ${
                      isSelected(date)
                        ? 'bg-primary text-primary-foreground shadow-brand'
                        : isToday(date)
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-muted hover:bg-muted/80'
                    }`}
                  >
                    <div className="text-sm font-semibold">
                      {date?.getDate()}
                    </div>
                    
                    {matchData && (
                      <div className="mt-1 space-y-1">
                        <div className={`text-xs px-1 py-0.5 rounded ${getImportanceColor(matchData?.importance)}`}>
                          {matchData?.count} jogos
                        </div>
                        
                        {matchData?.hasLive && (
                          <div className="flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse-live"></div>
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Quick Date Navigation */}
      <div className="mt-4 pt-4 border-t">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={isToday(selectedDate) ? "default" : "outline"}
            size="sm"
            onClick={() => onDateSelect(today)}
          >
            Hoje
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const yesterday = new Date(today);
              yesterday?.setDate(today?.getDate() - 1);
              onDateSelect(yesterday);
            }}
          >
            Ontem
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const tomorrow = new Date(today);
              tomorrow?.setDate(today?.getDate() + 1);
              onDateSelect(tomorrow);
            }}
          >
            Amanhã
          </Button>
        </div>
      </div>
      {/* Match Summary for Selected Date */}
      {selectedDate && matchDays?.[formatDateKey(selectedDate)] && (
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {selectedDate?.toLocaleDateString('pt-PT', { 
                weekday: 'long', 
                day: 'numeric', 
                month: 'long' 
              })}
            </span>
            
            <div className="flex items-center space-x-2">
              <span className="font-semibold">
                {matchDays?.[formatDateKey(selectedDate)]?.count} jogos programados
              </span>
              
              {matchDays?.[formatDateKey(selectedDate)]?.hasLive && (
                <div className="flex items-center space-x-1 text-secondary">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse-live"></div>
                  <span className="text-xs font-mono">Ao vivo</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;