function TabNavigation({ tabs, activeTab, onTabChange }) {
  return (
    <div className="border-b border-gray-200">
      <nav className="flex -mb-px">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } flex-1 py-4 px-1 text-center border-b-2 font-medium text-sm sm:text-base transition-colors`}
          >
            {tab.icon && <tab.icon className="w-5 h-5 mx-auto mb-1" />}
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default TabNavigation;