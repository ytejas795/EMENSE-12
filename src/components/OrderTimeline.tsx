import { motion } from "framer-motion";
import { Check, Package, Truck, MapPin, Home, ShoppingBag } from "lucide-react";
import { OrderStatus, OrderTimelineEvent } from "@/types/product";

interface OrderTimelineProps {
  timeline: OrderTimelineEvent[];
  currentStatus: OrderStatus;
}

const statusSteps: { status: OrderStatus; label: string; icon: React.ElementType }[] = [
  { status: "placed", label: "Order Placed", icon: ShoppingBag },
  { status: "confirmed", label: "Confirmed", icon: Check },
  { status: "packed", label: "Packed", icon: Package },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "out_for_delivery", label: "Out for Delivery", icon: MapPin },
  { status: "delivered", label: "Delivered", icon: Home },
];

const OrderTimeline = ({ timeline, currentStatus }: OrderTimelineProps) => {
  const currentStepIndex = statusSteps.findIndex((s) => s.status === currentStatus);

  const getTimelineEvent = (status: OrderStatus) =>
    timeline.find((t) => t.status === status);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-0">
      {statusSteps.map((step, index) => {
        const event = getTimelineEvent(step.status);
        const isCompleted = index <= currentStepIndex;
        const isCurrent = index === currentStepIndex;
        const Icon = step.icon;

        return (
          <motion.div
            key={step.status}
            className="flex gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Timeline line and dot */}
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  isCompleted
                    ? "bg-primary border-primary text-primary-foreground"
                    : "bg-background border-border text-muted-foreground"
                } ${isCurrent ? "ring-4 ring-primary/20" : ""}`}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
              </div>
              {index < statusSteps.length - 1 && (
                <div
                  className={`w-0.5 h-16 ${
                    index < currentStepIndex ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>

            {/* Content */}
            <div className={`pb-8 ${index === statusSteps.length - 1 ? "pb-0" : ""}`}>
              <p
                className={`font-medium ${
                  isCompleted ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.label}
              </p>
              {event && (
                <>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDate(event.date)}
                  </p>
                  {event.description && (
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {event.description}
                    </p>
                  )}
                </>
              )}
              {!event && !isCompleted && (
                <p className="text-xs text-muted-foreground mt-1">Pending</p>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default OrderTimeline;
