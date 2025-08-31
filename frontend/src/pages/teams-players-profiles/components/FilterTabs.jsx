import React from 'react';
import Icon from '../../../components/AppIcon';

const FilterTabs = ({ activeTab, onTabChange, tabs }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tabs?.map((tab) => (
        <button
          key={tab?.id}
          onClick={() => onTabChange(tab?.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            activeTab === tab?.id
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
          }`}
        >
          <Icon name={tab?.icon} size={16} />
          <span>{tab?.label}</span>
          {tab?.count && (
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === tab?.id
                ? 'bg-primary-foreground/20 text-primary-foreground'
                : 'bg-foreground/10 text-muted-foreground'
            }`}>
              {tab?.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;