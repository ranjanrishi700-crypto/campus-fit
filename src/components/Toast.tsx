import React from "react";

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onDismiss }) => {
  if (!message) return null;

  return (
    <aside className="toast-banner" role="status" aria-live="polite">
      <div className="toast-icon">?</div>
      <div className="toast-body">{message}</div>
      <button type="button" className="toast-close" onClick={onDismiss} aria-label="Dismiss notification">
        ?
      </button>
    </aside>
  );
};
