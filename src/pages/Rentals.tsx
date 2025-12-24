import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, IndianRupee, Clock, CheckCircle, XCircle, Package } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

interface Rental {
  id: string;
  machine_name: string;
  rental_duration: string;
  total_price: number;
  status: string;
  start_date?: string;
  admin_status?: string;
  user_name?: string;
  phone?: string;
  village_name?: string;
  booking_date?: string;
}

const Rentals = () => {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    if (user) {
      fetchRentals();
    }
  }, [user, isAdmin]);

  const fetchRentals = async () => {
    try {
      if (isAdmin) {
        const { data, error } = await supabase
          .from("rentals")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        setRentals(data || []);
      } else {
        const { data, error } = await supabase
          .from("rental_requests")
          .select("*")
          .eq("user_id", user?.id)
          .order("created_at", { ascending: false });
        if (error) throw error;
        setRentals(data || []);
      }
    } catch (error) {
      console.error("Error fetching rentals:", error);
      toast.error("Failed to load rentals");
    } finally {
      setLoading(false);
    }
  };

  const updateRentalStatus = async (id: string, status: string) => {
    if (!isAdmin) {
      toast.error("Unauthorized: Only admins can update rental status");
      return;
    }
    try {
      const { error } = await supabase.from("rentals").update({ status }).eq("id", id);
      if (error) throw error;
      toast.success(`Rental marked as ${status}`);
      fetchRentals();
    } catch (error) {
      console.error("Error updating rental:", error);
      toast.error("Failed to update rental");
    }
  };

  const getStatusBadge = (rental: Rental) => {
    if (isAdmin) {
      return (
        <Badge 
          variant={rental.status === "ongoing" ? "default" : "secondary"}
          className="capitalize"
        >
          {rental.status}
        </Badge>
      );
    }

    switch (rental.admin_status) {
      case "pending":
        return (
          <Badge variant="outline" className="gap-1.5 border-warning/50 text-warning bg-warning/10">
            <Clock className="h-3 w-3" />
            Pending
          </Badge>
        );
      case "approved":
        return (
          <Badge className="gap-1.5 bg-success text-success-foreground">
            <CheckCircle className="h-3 w-3" />
            Approved
          </Badge>
        );
      case "rejected":
        return (
          <Badge variant="destructive" className="gap-1.5">
            <XCircle className="h-3 w-3" />
            Rejected
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {isAdmin ? "All Rentals" : "My Rental Requests"}
          </h1>
          <p className="text-muted-foreground">
            {isAdmin 
              ? "Manage all active rentals" 
              : "View your rental requests and their approval status"}
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-muted-foreground">Loading rentals...</p>
          </div>
        ) : rentals.length === 0 ? (
          <Card className="border-border/50">
            <CardContent className="py-16 text-center">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">
                {isAdmin ? "No Active Rentals" : "No Rental Requests"}
              </h2>
              <p className="text-muted-foreground">
                {isAdmin 
                  ? "No active rentals at the moment." 
                  : "You haven't submitted any rental requests yet."}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:gap-6">
            {rentals.map((rental, index) => (
              <Card 
                key={rental.id}
                className="border-border/50 shadow-soft animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-4 md:p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div className="space-y-1">
                      <h2 className="text-xl md:text-2xl font-bold">{rental.machine_name}</h2>
                      {isAdmin && rental.start_date && (
                        <p className="text-sm text-muted-foreground">
                          Started: {new Date(rental.start_date).toLocaleDateString()}
                        </p>
                      )}
                      {!isAdmin && rental.booking_date && (
                        <p className="text-sm text-muted-foreground">
                          Requested: {new Date(rental.booking_date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {getStatusBadge(rental)}
                  </div>

                  {!isAdmin && rental.user_name && (
                    <div className="mb-4 p-3 md:p-4 bg-muted/50 rounded-xl">
                      <div className="grid sm:grid-cols-3 gap-2 text-sm">
                        <p><span className="font-medium text-foreground">Name:</span> {rental.user_name}</p>
                        <p><span className="font-medium text-foreground">Phone:</span> {rental.phone}</p>
                        <p><span className="font-medium text-foreground">Location:</span> {rental.village_name}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="font-semibold">{rental.rental_duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                      <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                        <IndianRupee className="h-5 w-5 text-success" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Total Price</p>
                        <p className="text-xl font-bold text-primary">
                          ₹{rental.total_price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>

                  {isAdmin && rental.status === "ongoing" && (
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => updateRentalStatus(rental.id, "completed")} 
                        className="flex-1"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Completed
                      </Button>
                      <Button 
                        variant="secondary" 
                        size="sm" 
                        onClick={() => updateRentalStatus(rental.id, "returned")} 
                        className="flex-1"
                      >
                        Mark Returned
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Rentals;
