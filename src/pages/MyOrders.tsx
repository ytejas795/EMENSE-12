import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Package, ChevronRight, Eye } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { mockOrders } from "@/data/products";
import { OrderStatus } from "@/types/product";

const statusColors: Record<OrderStatus, string> = {
  placed: "bg-muted text-muted-foreground",
  confirmed: "bg-lavender-soft text-lavender-deep",
  packed: "bg-gold-soft text-foreground",
  shipped: "bg-primary/10 text-primary",
  out_for_delivery: "bg-gold/10 text-foreground",
  delivered: "bg-primary text-primary-foreground",
};

const statusLabels: Record<OrderStatus, string> = {
  placed: "Order Placed",
  confirmed: "Confirmed",
  packed: "Packed",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

const MyOrders = () => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 md:pt-32 pb-16">
        <div className="container max-w-4xl">
          <motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">My Orders</h1>
            <p className="text-muted-foreground">Track and manage your orders</p>
          </motion.div>

          {mockOrders.length === 0 ? (
            <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-display text-xl font-semibold mb-2 text-foreground">No orders yet</h3>
              <p className="text-muted-foreground mb-6">Start shopping to see your orders here!</p>
              <Link to="/"><button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium">Start Shopping</button></Link>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {mockOrders.map((order, index) => (
                <motion.div key={order.orderId} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                  <Link to={`/orders/${order.orderId}`} className="block bg-card rounded-2xl border border-border p-6 hover:shadow-card transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Order #{order.orderId}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Placed on {formatDate(order.createdAt)}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status]}`}>{statusLabels[order.status]}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-3">
                        {order.items.slice(0, 3).map((item, i) => (
                          <img key={i} src={item.productImage} alt={item.productName} className="w-14 h-14 rounded-xl object-cover border-2 border-background" />
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-14 h-14 rounded-xl bg-muted border-2 border-background flex items-center justify-center text-sm font-medium text-muted-foreground">+{order.items.length - 3}</div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{order.items.map((item) => item.productName).join(", ")}</p>
                        <p className="text-sm text-muted-foreground">{order.items.length} item{order.items.length > 1 ? "s" : ""} • ₹{order.totalAmount.toLocaleString()}</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                    </div>
                    {order.trackingId && (
                      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                        <Eye className="h-3 w-3" /><span>Tracking: {order.trackingId}</span>
                      </div>
                    )}
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MyOrders;
