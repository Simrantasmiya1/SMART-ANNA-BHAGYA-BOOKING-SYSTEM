"use client";

import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, Mail, CircleHelp } from "lucide-react";

export default function HelpSupportPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header showUserInfo />

      <main className="container px-4 py-6 max-w-2xl mx-auto">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>

        <h1 className="text-3xl font-bold mb-6">Help & Support</h1>

        <div className="space-y-4">
          <Card>
            <CardContent className="p-4 flex gap-3">
              <Phone /> Helpline: 1800-123-456
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex gap-3">
              <Mail /> support@smartannabhagya.in
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex gap-3">
              <CircleHelp /> Visit nearest ration office for support
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}