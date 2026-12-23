import { type ReactNode, createContext, useCallback, useContext, useState } from "react";

interface ErrorContextValue {
  error: string | null;
  setError: (message: string | null) => void;
}

const ErrorContext = createContext<ErrorContextValue | undefined>(undefined);

export function ErrorContextProvider({ children }: { children: ReactNode }) {
  const [error, setError] = useState<string | null>(null);

  const setMessage = useCallback((message: string | null) => setError(message), []);

  return <ErrorContext.Provider value={{ error, setError: setMessage }}>
    {children}
    <ErrorPopup />
  </ErrorContext.Provider>
}

export function useError() {
  const ctx = useContext(ErrorContext);
  if (!ctx) throw new Error("Error Context is undefined");
  return ctx;
}

function ErrorPopup() {
  const { error, setError } = useError();

  if (!error) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="error-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[1px]"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-rose-200 bg-white p-6 text-slate-900 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-50 text-sm font-bold text-rose-600 ring-1 ring-rose-200">
            !
          </div>
          <div className="min-w-0 flex-1">
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {error}
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            onClick={() => setError(null)}
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  )
}
