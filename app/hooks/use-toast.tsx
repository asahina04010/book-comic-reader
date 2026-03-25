"use client";

import { useState, useCallback } from 'react';
import { toast as sonnerToast, ToastOptions } from 'sonner';

export const useToast = () => {
  const [toasts, setToasts] = useState<Array<{
    id: string;
    title: string;
    description?: string;
    variant?: 'default' | 'destructive' | 'success';
  }>>([]);

  const toast = useCallback((title: string, options?: ToastOptions) => {
    const id = Math.random().toString(36).substr(2, 9);
    sonnerToast(title, {
      ...options,
      onDismiss: () => {
        setToasts(prev => prev.filter(t => t.id !== id));
        options?.onDismiss?.();
      }
    });
    setToasts(prev => [...prev, {
      id,
      title,
      description: options?.description ?? '',
      variant: options?.variant ?? 'default'
    }]);
  }, []);

  return { toast };
};