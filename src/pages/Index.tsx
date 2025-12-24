import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import MachineCard from "@/components/MachineCard";
import { machines } from "@/data/machines";
import { Activity, Shield, Zap, Heart, ArrowRight, Sparkles } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const featuredMachines = machines.filter((m) => m.availability).slice(0, 3);

  const features = [
    {
      icon: Shield,
      title: "Certified Quality",
      description: "All equipment thoroughly inspected and certified by experts",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick shipping and professional installation support",
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      icon: Heart,
      title: "Flexible Rentals",
      description: "Daily, weekly, or monthly rental options available",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
    {
      icon: Activity,
      title: "Full Warranty",
      description: "Comprehensive warranty on all purchases",
      color: "text-success",
      bgColor: "bg-success/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 px-4 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 gradient-radial" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float animation-delay-200" />
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium animate-fade-in">
              <Sparkles className="h-4 w-4" />
              <span>Trusted by 500+ Healthcare Providers</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-in-up">
              Premium Refurbished{" "}
              <span className="text-gradient">Medical Equipment</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Affordable, certified, and reliable medical equipment for clinics, hospitals, and healthcare providers across India.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fade-in-up animation-delay-200">
              <Button 
                size="lg" 
                onClick={() => navigate("/machines")}
                className="h-12 px-8 text-base shadow-soft hover:shadow-glow transition-shadow gap-2"
              >
                Browse Equipment
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => navigate("/machines?filter=rental")}
                className="h-12 px-8 text-base border-2"
              >
                Explore Rentals
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 md:pt-12 animate-fade-in-up animation-delay-300">
              {[
                { value: "500+", label: "Machines Sold" },
                { value: "98%", label: "Satisfaction" },
                { value: "24/7", label: "Support" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We provide top-quality refurbished medical equipment with unmatched service
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover-lift border-0 shadow-soft bg-card"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`h-7 w-7 ${feature.color}`} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Machines */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Equipment</h2>
              <p className="text-muted-foreground">Explore our most popular medical devices</p>
            </div>
            <Button 
              variant="outline" 
              onClick={() => navigate("/machines")}
              className="w-fit gap-2"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMachines.map((machine, index) => (
              <div 
                key={machine.id} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <MachineCard machine={machine} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl overflow-hidden gradient-hero p-8 md:p-12 lg:p-16">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                Need Equipment for Your Clinic?
              </h2>
              <p className="text-lg text-primary-foreground/90">
                Whether you need to buy or rent, we have flexible options to suit your healthcare facility's needs.
              </p>
              <Button 
                size="lg" 
                variant="secondary" 
                onClick={() => navigate("/machines")}
                className="h-12 px-8 text-base shadow-soft gap-2"
              >
                Get Started Today
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Activity className="h-5 w-5" />
              <span className="font-semibold">MediEquip</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 MediEquip. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
