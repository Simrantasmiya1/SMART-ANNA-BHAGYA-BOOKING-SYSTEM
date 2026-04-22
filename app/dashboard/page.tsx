"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { CitizenInfoCard } from "@/components/dashboard/citizen-info-card";
import { EntitlementCard } from "@/components/dashboard/entitlement-card";
import { BookingStatus } from "@/components/dashboard/booking-status";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { useAuth } from "@/lib/auth-context";

export default function DashboardPage() {
  const { citizen, currentBooking, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !citizen) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showUserInfo />

      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">
            Welcome back, {citizen.name.split(" ")[0]}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your ration slot bookings and view your entitlements
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            <CitizenInfoCard citizen={citizen} />
            <BookingStatus booking={currentBooking} />
            <EntitlementCard citizen={citizen} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <QuickActions hasBooking={!!currentBooking} />
          </div>
        </div>
      </main>

      <footer className="border-t bg-card py-4">
        <div className="container px-4 md:px-6 text-center text-sm text-muted-foreground">
          <p>Smart Anna Bhagya - Department of Food and Civil Supplies</p>
        </div>
      </footer>
    </div>
  );
}
