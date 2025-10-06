import { Wifi, WifiOff } from 'lucide-react';
import { Button } from './ui/button';

interface OnlineStatusToggleProps {
  isOffline: boolean;
  onToggle: () => void;
  onShowToast?: (type: 'success' | 'error', title: string, description?: string) => void;
}

export function OnlineStatusToggle({ isOffline, onToggle, onShowToast }: OnlineStatusToggleProps) {
  const handleToggle = () => {
    // Show toast notification based on current state (before toggle)
    if (onShowToast) {
      if (isOffline) {
        // Currently offline, going online
        onShowToast('success', '✅ You are Online', 'All features are now available.');
      } else {
        // Currently online, going offline
        onShowToast('error', 'You are now offline', 'Some features may be limited.');
      }
    }
    
    // Toggle the state
    onToggle();
  };

  return (
    <Button
      onClick={handleToggle}
      variant="outline"
      size="sm"
      className="flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-gray-200 text-gray-700 hover:bg-white hover:border-gray-300 transition-smooth active:scale-95 text-xs px-3 py-1.5 h-auto"
    >
      {isOffline ? (
        <>
          <WifiOff className="w-3 h-3" />
          Go Online
        </>
      ) : (
        <>
          <Wifi className="w-3 h-3" />
          Go Offline
        </>
      )}
    </Button>
  );
}