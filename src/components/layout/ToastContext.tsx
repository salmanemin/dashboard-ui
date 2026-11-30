import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

type ToastContextValue = (message: string) => void;

const ToastContext = createContext<ToastContextValue>(() => undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const timeoutRef = useRef<number | undefined>(undefined);

  const notify = useCallback((nextMessage: string) => {
    setMessage(nextMessage);
    window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setMessage(""), 2700);
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      {message && <div className="toast" role="status" aria-live="polite">{message}</div>}
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
