"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/lib/auth-context";
import { findShopById } from "@/lib/mock-data";
import {
  Ticket,
  Clock,
  Users,
  RefreshCw,
  WifiOff,
  Wifi,
  ArrowLeft,
  MapPin,
  CalendarCheck,
  ChevronRight,
  Zap,
  MessageCircle,
} from "lucide-react";

interface QueueStatus {
  currentToken: string;
  currentTokenNumber: number;
  totalInQueue: number;
  estimatedWaitMinutes: number;
  lastSynced: Date;
}

export default function LiveQueuePage() {
  const { citizen, currentBooking, isAuthenticated } = useAuth();
  const router = useRouter();

  const [isOnline, setIsOnline] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [queueStatus, setQueueStatus] = useState<QueueStatus | null>(null);

  const getTokenNumber = useCallback((token: string): number => {
    const match = token.match(/\d+$/);
    return match ? parseInt(match[0], 10) : 0;
  }, []);

  const fetchQueueStatus = useCallback(() => {
    if (!currentBooking) return;

    const myTokenNum = getTokenNumber(currentBooking.tokenNumber);
    const currentServing = Math.max(
      1,
      myTokenNum - Math.floor(Math.random() * 15) - 3
    );

    const peopleAhead = Math.max(0, myTokenNum - currentServing);
    const estimatedWait = peopleAhead * 4;

    setQueueStatus({
      currentToken: `AB${currentServing.toString().padStart(4, "0")}`,
      currentTokenNumber: currentServing,
      totalInQueue: myTokenNum + 5,
      estimatedWaitMinutes: estimatedWait,
      lastSynced: new Date(),
    });
  }, [currentBooking, getTokenNumber]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
      return;
    }

    if (!currentBooking) {
      router.push("/dashboard");
      return;
    }

    fetchQueueStatus();

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    setIsOnline(navigator.onLine);

    const interval = setInterval(() => {
      if (navigator.onLine) {
        fetchQueueStatus();
      }
    }, 30000);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      clearInterval(interval);
    };
  }, [isAuthenticated, currentBooking, router, fetchQueueStatus]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    fetchQueueStatus();
    setIsRefreshing(false);
  };

  if (!isAuthenticated || !citizen || !currentBooking) {
    return null;
  }

  const shop = findShopById(currentBooking.shopId);

  const myTokenNumber = getTokenNumber(currentBooking.tokenNumber);

  const peopleAhead = queueStatus
    ? Math.max(0, myTokenNumber - queueStatus.currentTokenNumber)
    : 0;

  const progressPercent = queueStatus
    ? Math.min(
        100,
        (queueStatus.currentTokenNumber / myTokenNumber) * 100
      )
    : 0;

  const formattedDate = new Date(currentBooking.date).toLocaleDateString(
    "en-US",
    {
      weekday: "short",
      day: "numeric",
      month: "short",
    }
  );

  const formatLastSynced = (date: Date) => {
    const now = new Date();
    const diffSeconds = Math.floor(
      (now.getTime() - date.getTime()) / 1000
    );

    if (diffSeconds < 60) return "Just now";
    if (diffSeconds < 120) return "1 minute ago";
    return `${Math.floor(diffSeconds / 60)} minutes ago`;
  };

  const qrData = JSON.stringify({
    token: currentBooking.tokenNumber,
    rationCard: citizen.rationCardNumber,
    shop: currentBooking.shopId,
    date: currentBooking.date,
    slot: currentBooking.timeSlotLabel,
  });

  const handleWhatsAppShare = () => {
    const message = `Smart Anna Bhagya Token Confirmation

Token: ${currentBooking.tokenNumber}
Date: ${formattedDate}
Time: ${currentBooking.timeSlotLabel}
Shop: ${currentBooking.shopName}

Please show QR code at the ration shop.`;

    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showUserInfo />

      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="max-w-lg mx-auto">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>

          {!isOnline && (
            <div className="mb-6 rounded-xl border px-4 py-3 bg-yellow-50">
              <div className="flex items-center gap-2">
                <WifiOff className="h-4 w-4 text-yellow-600" />
                <p className="text-sm font-medium">
                  Offline Mode Active
                </p>
              </div>
            </div>
          )}

          {/* Token Card */}
          <Card className="mb-6 overflow-hidden shadow-xl border-0">
            <div className="bg-primary text-white p-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Ticket className="h-5 w-5" />
                  <span>Your Token</span>
                </div>

                <Badge className="bg-white/20 text-white border-0">
                  Active
                </Badge>
              </div>

              <p className="text-4xl font-bold text-center py-3 font-mono">
                {currentBooking.tokenNumber}
              </p>

              <div className="text-center text-sm opacity-90">
                {formattedDate} | {currentBooking.timeSlotLabel}
              </div>
            </div>

            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Scan for verification
              </p>

              <div className="inline-block bg-white p-4 rounded-xl border shadow-sm">
                <QRCodeSVG
                  value={qrData}
                  size={170}
                  level="H"
                  bgColor="#ffffff"
                  fgColor="#111827"
                />
              </div>

              <p className="text-xs text-muted-foreground mt-3">
                Show this QR code at the Fair Price Shop
              </p>
            </CardContent>
          </Card>

          {/* Queue Status */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Live Queue Status
                </CardTitle>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleRefresh}
                >
                  <RefreshCw
                    className={`h-4 w-4 ${
                      isRefreshing ? "animate-spin" : ""
                    }`}
                  />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-muted text-center">
                  <p className="text-xs text-muted-foreground">
                    Now Serving
                  </p>
                  <p className="text-xl font-bold">
                    {queueStatus?.currentToken}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-primary/10 text-center">
                  <p className="text-xs text-primary">Your Token</p>
                  <p className="text-xl font-bold text-primary">
                    {currentBooking.tokenNumber}
                  </p>
                </div>
              </div>

              <Progress value={progressPercent} className="h-3" />

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-muted">
                  <p className="text-xs text-muted-foreground">
                    People Ahead
                  </p>
                  <p className="text-xl font-bold">{peopleAhead}</p>
                </div>

                <div className="p-4 rounded-xl bg-muted">
                  <p className="text-xs text-muted-foreground">
                    Est. Wait
                  </p>
                  <p className="text-xl font-bold">
                    {queueStatus?.estimatedWaitMinutes}m
                  </p>
                </div>
              </div>

              <p className="text-xs text-center text-muted-foreground">
                Last synced:{" "}
                {queueStatus
                  ? formatLastSynced(queueStatus.lastSynced)
                  : "Never"}
              </p>
            </CardContent>
          </Card>

          {/* Shop Card */}
          <Card className="mb-6">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>

              <div className="flex-1">
                <p className="text-xs text-muted-foreground">
                  Collection Point
                </p>
                <p className="font-semibold">
                  {currentBooking.shopName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {shop?.address}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Buttons */}
          <div className="grid gap-3 sm:grid-cols-2">
            <Button
              onClick={handleWhatsAppShare}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Share on WhatsApp
            </Button>

            <Button asChild variant="outline">
              <Link href="/my-booking">
                View Booking
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}