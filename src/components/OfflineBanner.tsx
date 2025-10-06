import { WifiOff, RefreshCw } from "lucide-react";

interface OfflineBannerProps {
  isOffline: boolean;
  isSyncing?: boolean;
}

export function OfflineBanner({ isOffline, isSyncing }: OfflineBannerProps) {
  if (!isOffline && !isSyncing) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#F9A825] text-black py-3 px-6 shadow-premium animate-slide-up">
      <div className="max-w-lg mx-auto flex items-center justify-center gap-3">
        {isSyncing ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin" />
            <p className="text-sm">Syncing your submissions...</p>
          </>
        ) : (
          <>
            <WifiOff className="w-5 h-5" />
            <p className="text-sm">
              Offline: Your submission will sync once online
            </p>
          </>
        )}
      </div>
    </div>
  );
}
