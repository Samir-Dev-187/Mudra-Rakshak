import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

interface Toast {
  id: string;
  type: 'success' | 'error';
  title: string;
  description?: string;
  duration?: number;
}

interface SimpleToastProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function SimpleToast({ toasts, onRemove }: SimpleToastProps) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 space-y-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onRemove }: { toast: Toast; onRemove: (id: string) => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration || 3000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  return (
    <div className="glass-card rounded-2xl shadow-premium-lg p-4 min-w-80 max-w-sm animate-slide-up">
      <div className="flex items-start gap-3">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
          toast.type === 'success' ? 'bg-green-100' : 'bg-red-100'
        }`}>
          {toast.type === 'success' ? (
            <CheckCircle className="w-4 h-4 text-green-600" />
          ) : (
            <XCircle className="w-4 h-4 text-red-600" />
          )}
        </div>
        <div className="flex-1">
          <p className={`text-sm ${
            toast.type === 'success' ? 'text-green-800' : 'text-red-800'
          }`}>
            {toast.title}
          </p>
          {toast.description && (
            <p className="text-xs text-gray-600 mt-1">{toast.description}</p>
          )}
        </div>
        <button
          onClick={() => onRemove(toast.id)}
          className="text-gray-400 hover:text-gray-600 transition-smooth"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Simple toast manager hook
export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { ...toast, id }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const success = (title: string, description?: string) => {
    addToast({ type: 'success', title, description });
  };

  const error = (title: string, description?: string) => {
    addToast({ type: 'error', title, description });
  };

  return {
    toasts,
    removeToast,
    success,
    error,
  };
}