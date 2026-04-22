"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package } from "lucide-react";

export default function EntitlementsPage() {
  const { citizen } = useAuth();

  if (!citizen) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header showUserInfo />

      <main className="container px-4 py-6 max-w-2xl mx-auto">
        <Button asChild variant="ghost" className="mb-4">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>

        <h1 className="text-3xl font-bold mb-6">Monthly Items</h1>

        <Card>
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-primary" />
              <p>Rice: {citizen.entitlements.rice} kg</p>
            </div>

            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-primary" />
              <p>Wheat: {citizen.entitlements.wheat} kg</p>
            </div>

            <div className="flex items-center gap-3">
              <Package className="h-5 w-5 text-primary" />
              <p>Ragi: {citizen.entitlements.ragi} kg</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}