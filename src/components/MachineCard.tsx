import { Machine } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Calendar, Eye, IndianRupee } from "lucide-react";
import { cn } from "@/lib/utils";

interface MachineCardProps {
  machine: Machine;
}

const MachineCard = ({ machine }: MachineCardProps) => {
  const navigate = useNavigate();

  const getConditionStyles = (condition: string) => {
    switch (condition) {
      case "Excellent":
        return "bg-success/10 text-success border-success/20";
      case "Good":
        return "bg-primary/10 text-primary border-primary/20";
      case "Fair":
        return "bg-warning/10 text-warning border-warning/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="group overflow-hidden border-border/50 hover-lift bg-card h-full flex flex-col">
      {/* Image Section */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-muted">
        <img
          src={machine.image}
          alt={machine.machineName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Unavailable overlay */}
        {!machine.availability && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              Currently Unavailable
            </Badge>
          </div>
        )}
        
        {/* Condition badge */}
        <Badge 
          className={cn(
            "absolute top-3 right-3 border font-medium",
            getConditionStyles(machine.condition)
          )}
        >
          {machine.condition}
        </Badge>

        {/* Category badge */}
        <Badge 
          variant="secondary"
          className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm"
        >
          {machine.category}
        </Badge>
      </div>

      <CardHeader className="pb-2">
        <div className="space-y-1">
          <h3 className="font-bold text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
            {machine.machineName}
          </h3>
          <p className="text-sm text-muted-foreground">{machine.type}</p>
        </div>
      </CardHeader>

      <CardContent className="flex-grow pb-4">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {machine.description}
        </p>
        
        {/* Pricing */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Buy Price</span>
            <div className="flex items-center gap-0.5 text-xl font-bold text-primary">
              <IndianRupee className="h-4 w-4" />
              <span>{machine.price.toLocaleString()}</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Rent from</span>
            <span className="font-semibold">₹{machine.rentalPricing.perDay}/day</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-4 border-t border-border/50">
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => navigate(`/machines/${machine.id}`)}
        >
          <Eye className="h-4 w-4 mr-1.5" />
          Details
        </Button>
        {machine.availability && (
          <>
            <Button
              size="sm"
              className="flex-1"
              onClick={() => navigate(`/machines/${machine.id}?action=buy`)}
            >
              <ShoppingCart className="h-4 w-4 mr-1.5" />
              Buy
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/machines/${machine.id}?action=rent`)}
            >
              <Calendar className="h-4 w-4" />
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
};

export default MachineCard;
