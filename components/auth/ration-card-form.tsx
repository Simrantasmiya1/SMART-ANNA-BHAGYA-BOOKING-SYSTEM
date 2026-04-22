"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { useAuth } from "@/lib/auth-context";
import { CreditCard, AlertCircle, ArrowRight } from "lucide-react";

export function RationCardForm() {
  const [rationCardNumber, setRationCardNumber] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const result = login(rationCardNumber);
    
    if (result.success) {
      router.push("/dashboard");
    } else {
      setError(result.error || "Verification failed. Please try again.");
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (value.length <= 12) {
      setRationCardNumber(value);
      setError("");
    }
  };

  return (
    <Card className="w-full max-w-md border-2 border-primary/20 shadow-lg">
      <CardHeader className="text-center space-y-2 pb-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <CreditCard className="h-7 w-7 text-primary" />
        </div>
        <CardTitle className="text-2xl font-bold text-foreground">
          Verify Your Identity
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          Enter your Ration Card number to access the slot booking system
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="rationCard" className="text-sm font-medium">
                Ration Card Number
              </FieldLabel>
              <Input
                id="rationCard"
                type="text"
                placeholder="e.g., KA1234567890"
                value={rationCardNumber}
                onChange={handleInputChange}
                className="h-12 text-lg font-mono tracking-wider uppercase"
                autoComplete="off"
                disabled={isLoading}
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                10-12 character alphanumeric code printed on your ration card
              </p>
            </Field>
          </FieldGroup>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold"
            disabled={rationCardNumber.length < 10 || isLoading}
          >
            {isLoading ? (
              <>
                <Spinner className="mr-2" />
                Verifying...
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <div className="rounded-lg bg-secondary/30 p-3 space-y-1">
            <p className="text-xs font-medium text-secondary-foreground">
              Demo Mode Active
            </p>
            <p className="text-xs text-muted-foreground">
              Enter any 10-12 character alphanumeric code (e.g., <span className="font-mono font-medium">KA1234567890</span>) to login with auto-generated sample data.
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
