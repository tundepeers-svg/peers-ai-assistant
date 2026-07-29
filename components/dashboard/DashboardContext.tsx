"use client";

import {
  createContext,
  useContext,
  useRef,
  useCallback,
  ReactNode,
} from "react";

type ChatHandler = (message: string) => void;

type DashboardContextType = {
  sendChatMessage: (message: string) => void;
  registerChatHandler: (handler: ChatHandler) => void;
};

const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined
);

export function DashboardProvider({
  children,
}: {
  children: ReactNode;
}) {
  const chatHandlerRef = useRef<ChatHandler | null>(null);

  const registerChatHandler = useCallback((handler: ChatHandler) => {
    chatHandlerRef.current = handler;
  }, []);

  const sendChatMessage = useCallback((message: string) => {
    chatHandlerRef.current?.(message);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        sendChatMessage,
        registerChatHandler,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboard must be used within DashboardProvider"
    );
  }

  return context;
}