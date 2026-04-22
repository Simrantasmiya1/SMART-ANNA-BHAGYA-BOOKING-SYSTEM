"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Citizen, Booking } from "./types";
import { findCitizenByRationCard, findBookingByRationCard, generateDemoCitizen } from "./mock-data";

interface AuthContextType {
  citizen: Citizen | null;
  currentBooking: Booking | null;
  isAuthenticated: boolean;
  login: (rationCardNumber: string) => { success: boolean; error?: string };
  logout: () => void;
  refreshBooking: () => void;
  setCurrentBooking: (booking: Booking | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [citizen, setCitizen] = useState<Citizen | null>(null);
  const [currentBooking, setCurrentBooking] = useState<Booking | null>(null);

  const login = useCallback((rationCardNumber: string): { success: boolean; error?: string } => {
    const trimmed = rationCardNumber.trim().toUpperCase();

    // Validate format: alphanumeric, 10-12 characters
    if (!/^[A-Z0-9]{10,12}$/.test(trimmed)) {
      return {
        success: false,
        error: "Invalid format. Ration Card number must be 10-12 alphanumeric characters.",
      };
    }

    // Demo mode: Try to find existing citizen, otherwise auto-create one
    let foundCitizen = findCitizenByRationCard(trimmed);
    
    if (!foundCitizen) {
      // Auto-create a demo citizen for any valid ration card format
      foundCitizen = generateDemoCitizen(trimmed);
    }

    setCitizen(foundCitizen);
    const booking = findBookingByRationCard(trimmed);
    setCurrentBooking(booking || null);

    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setCitizen(null);
    setCurrentBooking(null);
  }, []);

  const refreshBooking = useCallback(() => {
    if (citizen) {
      const booking = findBookingByRationCard(citizen.rationCardNumber);
      setCurrentBooking(booking || null);
    }
  }, [citizen]);

  return (
    <AuthContext.Provider
      value={{
        citizen,
        currentBooking,
        isAuthenticated: citizen !== null,
        login,
        logout,
        refreshBooking,
        setCurrentBooking,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
