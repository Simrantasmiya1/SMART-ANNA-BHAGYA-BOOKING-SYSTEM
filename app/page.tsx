import { Header } from "@/components/layout/header";
import { RationCardForm } from "@/components/auth/ration-card-form";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, CheckCircle2, Shield } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background py-12 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              
              {/* Left Content */}
              <div className="flex flex-col justify-center space-y-6 text-center lg:text-left">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full border border-secondary/50 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary-foreground">
                    <span className="mr-2 h-2 w-2 rounded-full bg-success animate-pulse" />
                    Government of Karnataka Initiative
                  </div>

                  <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl text-balance">
                    Book Your Ration
                    <span className="text-primary"> Collection Slot</span>
                  </h1>

                  <p className="mx-auto max-w-[600px] text-muted-foreground text-lg lg:mx-0 text-pretty">
                    Skip the long queues. Book your preferred time slot to collect
                    your monthly ration entitlements from your Fair Price Shop
                    through the Smart Anna Bhagya scheme.
                  </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <FeatureItem
                    icon={<Calendar className="h-5 w-5" />}
                    title="Easy Scheduling"
                    description="Book slots 14 days in advance"
                  />
                  <FeatureItem
                    icon={<Clock className="h-5 w-5" />}
                    title="Save Time"
                    description="No more waiting in queues"
                  />
                  <FeatureItem
                    icon={<CheckCircle2 className="h-5 w-5" />}
                    title="Instant Confirmation"
                    description="Get your token number immediately"
                  />
                  <FeatureItem
                    icon={<Shield className="h-5 w-5" />}
                    title="Secure & Official"
                    description="Government verified system"
                  />
                </div>
              </div>

              {/* Right Content */}
              <div className="flex flex-col gap-4 justify-center lg:justify-end w-full max-w-md mx-auto lg:mx-0">
                
                {/* Citizen Login */}
                <RationCardForm />

                {/* Admin Login Card */}
                <Card className="border-2 border-primary/20 shadow-sm">
                  <CardContent className="p-4 text-center space-y-3">
                    <h3 className="text-lg font-semibold text-foreground">
                      Admin Portal
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      Manage slots, stock, distribution and analytics
                    </p>

                    <a
                      href="/admin/login"
                      className="block w-full rounded-lg bg-primary text-white py-2 font-medium hover:opacity-90 transition"
                    >
                      Login as Admin
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                How It Works
              </h2>
              <p className="mt-2 text-muted-foreground">
                Book your ration slot in 4 simple steps
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <StepCard
                step={1}
                title="Verify Identity"
                description="Enter your Ration Card number to verify your identity"
              />
              <StepCard
                step={2}
                title="Select Shop"
                description="Choose your assigned Fair Price Shop location"
              />
              <StepCard
                step={3}
                title="Pick Date & Time"
                description="Select a convenient date and time slot"
              />
              <StepCard
                step={4}
                title="Get Token"
                description="Receive your booking confirmation and token number"
              />
            </div>
          </div>
        </section>

        {/* Entitlements */}
        <section className="py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Your Monthly Entitlements
              </h2>
              <p className="mt-2 text-muted-foreground">
                Based on your ration card category
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 max-w-4xl mx-auto">
              <CategoryCard
                category="AAY"
                fullName="Antyodaya Anna Yojana"
                items={["35 kg Rice", "20 kg Wheat", "5 kg Ragi"]}
                color="bg-secondary/20 border-secondary/50"
              />
              <CategoryCard
                category="BPL"
                fullName="Below Poverty Line"
                items={["20 kg Rice", "15 kg Wheat", "3 kg Ragi"]}
                color="bg-primary/10 border-primary/30"
              />
              <CategoryCard
                category="APL"
                fullName="Above Poverty Line"
                items={["15 kg Rice", "10 kg Wheat", "2 kg Ragi"]}
                color="bg-muted border-border"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card py-6">
        <div className="container px-4 md:px-6 text-center text-sm text-muted-foreground">
          <p>Smart Anna Bhagya Scheme - Government of Karnataka</p>
          <p className="mt-1">Department of Food and Civil Supplies</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 text-left">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-foreground text-sm">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function StepCard({
  step,
  title,
  description,
}: {
  step: number;
  title: string;
  description: string;
}) {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="pt-6">
        <div className="absolute -top-3 -right-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/5 text-4xl font-bold text-primary/20">
          {step}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg mb-4">
          {step}
        </div>
        <h3 className="font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function CategoryCard({
  category,
  fullName,
  items,
  color,
}: {
  category: string;
  fullName: string;
  items: string[];
  color: string;
}) {
  return (
    <Card className={`${color} border-2`}>
      <CardContent className="pt-6">
        <div className="text-center mb-4">
          <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-card text-sm font-bold">
            {category}
          </span>
          <p className="text-xs text-muted-foreground mt-2">{fullName}</p>
        </div>

        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}