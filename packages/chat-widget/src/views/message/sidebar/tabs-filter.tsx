interface ITabsFilter {
  activeTab: "all" | "pending";
  onChange: (tabKey: "all" | "pending") => void;
}

export default function TabsFilter({ activeTab, onChange }: ITabsFilter) {
  const tabs: { key: "all" | "pending"; label: string }[] = [
    {
      key: "all",
      label: "All",
    },
    {
      key: "pending",
      label: "Pending",
    },
  ];
  return (
    <div className="flex items-center gap-3 justify-center">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`px-5 py-1 rounded-xl cursor-pointer transition-colors duration-200
              ${
                isActive
                  ? "text-white bg-blue-500 font-semibold"
                  : "text-black bg-gray-100 hover:bg-gray-200 font-medium"
              }
                min-w-20
            `}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
