"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Ticket } from "lucide-react";

export default function BookingHistoryPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("smart_bookings");

    if (data) {
      setHistory(JSON.parse(data).reverse());
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header showUserInfo />

      <main className="container px-4 py-6 max-w-3xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>

        <h1 className="text-3xl font-bold mb-6">Booking History</h1>

        {history.length === 0 ? (
          <p className="text-muted-foreground">No booking history found.</p>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Ticket className="h-5 w-5 text-primary mt-1" />

                    <div>
                      <p className="font-semibold">{item.tokenNumber}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.shopName}
                      </p>
                      <p className="text-sm">
                        {item.date} | {item.timeSlotLabel}
                      </p>
                      <p className="text-xs mt-1">
                        Status: {item.status}
                      </p>
                    </div>

                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}