/**
 * Dashboard Context
 *
 * Provides communication between Executive Dashboard components and Chat
 * Allows Quick Actions to trigger chat messages
 */

"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type DashboardContextType = {
  sendChatMessage: (message: string) => void;
  registerChatHandler: (handler: (message: string) => void) => void;
};

const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined
);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [chatHandler, setChatHandler] = useState<
    ((message: string) => void) | null
  >(null);

  const sendChatMessage = (message: string) => {
    if (chatHandler) {
      chatHandler(message);
    }
  };

  const registerChatHandler = (handler: (message: string) => void) => {
    setChatHandler(() => handler);
  };

  return (
    <DashboardContext.Provider
      value={{ sendChatMessage, registerChatHandler }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within DashboardProvider");
  }
  return context;
}
