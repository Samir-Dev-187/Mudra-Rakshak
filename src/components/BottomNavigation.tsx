import { Home, Upload, Clock, User } from "lucide-react";

interface BottomNavigationProps {
  activeTab: "home" | "submit" | "history" | "profile";
  onTabChange: (tab: "home" | "submit" | "history" | "profile") => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "home" as const, label: "Home", icon: Home },
    { id: "submit" as const, label: "Submit", icon: Upload },
    { id: "history" as const, label: "History", icon: Clock },
    { id: "profile" as const, label: "Profile", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Safe area padding container */}
      <div className="pb-safe">
        {/* Navigation container with gradient background */}
        <div className="relative">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1976D2] via-[#1E88E5] to-[#26C6DA] rounded-t-3xl shadow-premium-lg"></div>
          
          {/* Glass overlay for premium look */}
          <div className="relative glass-dark rounded-t-3xl backdrop-blur-xl border-t border-white/20">
            <div className="max-w-lg mx-auto px-4 py-2">
              <div className="grid grid-cols-4 h-16">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => onTabChange(tab.id)}
                      className={`relative flex flex-col items-center justify-center gap-1 transition-smooth active:scale-95 ${
                        isActive ? "text-white" : "text-white/60"
                      }`}
                    >
                      {/* Active indicator - underline bar with blur */}
                      {isActive && (
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-full shadow-lg animate-slide-up"></div>
                      )}
                      
                      <div
                        className={`p-2 rounded-2xl transition-smooth ${
                          isActive ? "bg-white/20 shadow-lg backdrop-blur-sm" : "hover:bg-white/10"
                        }`}
                        style={isActive ? { boxShadow: '0 0 20px rgba(255, 255, 255, 0.3)' } : {}}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
