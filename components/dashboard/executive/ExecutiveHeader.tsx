/**
 * ExecutiveHeader Component
 *
 * Displays a personalized greeting with the current date and time
 * Part of the Peers AI Executive OS Dashboard
 */

"use client";

import { useEffect, useState } from "react";

type ExecutiveHeaderProps = {
  userName?: string;
};

export function ExecutiveHeader({ userName }: ExecutiveHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = () => {
    return currentTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-slate-900">
        {getGreeting()}
        {userName && `, ${userName}`}
      </h1>
      <p className="mt-2 text-lg text-slate-600">
        {formatDate()} • {formatTime()}
      </p>
    </div>
  );
}
