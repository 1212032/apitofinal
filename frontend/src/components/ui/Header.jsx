import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      name: 'Centro de Comando',
      path: '/homepage-sports-data-command-center',
      icon: 'BarChart3'
    },
    {
      name: 'Resultados ao Vivo',
      path: '/live-results-hub',
      icon: 'Radio'
    },
    {
      name: 'Estatísticas',
      path: '/deep-statistics-analytics',
      icon: 'TrendingUp'
    },
    {
      name: 'Equipas & Jogadores',
      path: '/teams-players-profiles',
      icon: 'Users'
    }
  ];

  const moreItems = [
    {
      name: 'Análise de Especialistas',
      path: '/expert-analysis-predictions',
      icon: 'Brain'
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container-brand">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/homepage-sports-data-command-center" className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-live rounded-lg">
              <Icon name="Zap" size={20} color="white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-brand-primary">ApitoFinal</span>
              <span className="text-xs text-muted-foreground font-mono">Sports Intelligence</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors smooth-interaction ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.name}</span>
              </Link>
            ))}
            
            {/* More Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors smooth-interaction">
                <Icon name="MoreHorizontal" size={16} />
                <span>Mais</span>
              </button>
              
              <div className="absolute right-0 mt-2 w-56 bg-popover border rounded-md shadow-brand opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-1">
                  {moreItems?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`flex items-center space-x-2 px-4 py-2 text-sm hover:bg-muted transition-colors ${
                        isActivePath(item?.path)
                          ? 'bg-primary text-primary-foreground'
                          : 'text-popover-foreground'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} />
                      <span>{item?.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
              <span className="font-mono">15.247 online</span>
            </div>
            
            <Button variant="outline" size="sm">
              <Icon name="Bell" size={16} />
            </Button>
            
            <Button variant="default" size="sm">
              Entrar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-card">
            <div className="py-4 space-y-2">
              {[...navigationItems, ...moreItems]?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.name}</span>
                </Link>
              ))}
              
              <div className="border-t pt-4 mt-4">
                <div className="flex items-center justify-between px-4 py-2">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-live"></div>
                    <span className="font-mono">15.247 adeptos online</span>
                  </div>
                </div>
                
                <div className="flex space-x-2 px-4 pt-2">
                  <Button variant="outline" size="sm" fullWidth>
                    <Icon name="Bell" size={16} />
                    Notificações
                  </Button>
                  <Button variant="default" size="sm" fullWidth>
                    Entrar
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;