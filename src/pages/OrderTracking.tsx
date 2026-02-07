import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, MapPin } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import OrderTimeline from "@/components/OrderTimeline";
import { Button } from "@/components/ui/button";
import { mockOrders } from "@/data/products";

const OrderTracking = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const order = mockOrders.find((o) => o.orderId === orderId);

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 text-center container">
          <h1 className="font-display text-3xl font-bold mb-4">Order Not Found</h1>
          <p className="text-muted-foreground mb-8">We couldn't find this order.</p>
          <Link to="/orders"><Button variant="default">View All Orders</Button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const estimatedDelivery = new Date(order.createdAt);
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 7);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 md:pt-32 pb-16">
        <div className="container max-w-4xl">
          <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Link to="/orders" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to My Orders
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">Order #{order.orderId}</h1>
                <p className="text-muted-foreground mt-1">Placed on {formatDate(order.createdAt)}</p>
              </div>
              {order.status !== "delivered" && (
                <p className="text-sm text-muted-foreground">Estimated delivery: <span className="font-medium text-foreground">{formatDate(estimatedDelivery.toISOString())}</span></p>
              )}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div className="lg:col-span-2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <h2 className="font-display text-xl font-semibold mb-8 text-foreground">Order Status</h2>
                <OrderTimeline timeline={order.timeline} currentStatus={order.status} />
                {order.trackingId && (
                  <div className="mt-8 pt-6 border-t border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Tracking ID</p>
                        <p className="font-mono font-medium text-foreground">{order.trackingId}</p>
                      </div>
                      <Button variant="outline" size="sm"><ExternalLink className="h-4 w-4 mr-2" />Track Shipment</Button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div className="space-y-6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-display text-lg font-semibold mb-4 text-foreground">Order Items</h3>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-3">
                      <img src={item.productImage} alt={item.productName} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold text-foreground">₹{item.price.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-border flex justify-between">
                  <span className="font-medium text-foreground">Total</span>
                  <span className="font-bold text-foreground text-lg">₹{order.totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-display text-lg font-semibold mb-4 text-foreground flex items-center gap-2"><MapPin className="h-4 w-4" />Delivery Address</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p className="font-medium text-foreground">{order.shippingDetails.name}</p>
                  <p>{order.shippingDetails.address}</p>
                  <p>{order.shippingDetails.city}, {order.shippingDetails.state} {order.shippingDetails.pincode}</p>
                  <p>{order.shippingDetails.phone}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OrderTracking;
