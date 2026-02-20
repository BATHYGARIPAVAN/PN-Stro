
import React from 'react';
import { useToast } from '../hooks/useToast';
import { Toast } from './Toast';

export const ToastContainer: React.FC = () => {
  const { toast, hideToast } = useToast();

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[100]">
      <Toast message={toast.message} type={toast.type} onDismiss={hideToast} />
    </div>
  );
};
