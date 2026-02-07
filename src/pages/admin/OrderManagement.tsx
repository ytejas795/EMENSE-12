import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft, LogOut, ChevronDown, ChevronUp, Package, Truck, MapPin, Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { useAdmin } from "@/contexts/AdminContext";
import { Order, OrderStatus } from "@/types/product";

const statusOptions: { value: OrderStatus; label: string }[] = [
  { value: "placed", label: "Order Placed" },
  { value: "confirmed", label: "Confirmed" },
  { value: "packed", label: "Packed" },
  { value: "shipped", label: "Shipped" },
  { value: "out_for_delivery", label: "Out for Delivery" },
  { value: "delivered", label: "Delivered" },
];

const courierOptions = ["BlueDart", "DTDC", "DHL", "FedEx", "India Post", "Delhivery", "Ecom Express"];

const statusColors: Record<OrderStatus, string> = {
  placed: "bg-muted text-muted-foreground",
  confirmed: "bg-lavender-soft text-lavender-deep",
  packed: "bg-gold/20 text-foreground",
  shipped: "bg-primary/10 text-primary",
  out_for_delivery: "bg-gold/10 text-foreground",
  delivered: "bg-primary text-primary-foreground",
};

const OrderManagement = () => {
  const { isAdminLoggedIn, adminLogout, orders, updateOrderStatus } = useAdmin();
  const navigate = useNavigate();

  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [trackingModal, setTrackingModal] = useState<Order | null>(null);
  const [trackingId, setTrackingId] = useState("");
  const [courierName, setCourierName] = useState(courierOptions[0]);
  const [newStatus, setNewStatus] = useState<OrderStatus>("shipped");

  if (!isAdminLoggedIn) {
    navigate("/admin");
    return null;
  }

  const handleUpdateStatus = (orderId: string, status: OrderStatus, tracking?: string, courier?: string) => {
    updateOrderStatus(orderId, status, tracking, courier);
  };

  const handleTrackingSubmit = () => {
    if (!trackingModal) return;
    handleUpdateStatus(trackingModal.orderId, newStatus, trackingId, courierName);
    setTrackingModal(null);
    setTrackingId("");
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link to="/" className="font-display text-xl font-bold text-gradient">EMENSE</Link>
            <span className="text-sm text-muted-foreground px-2 py-0.5 bg-muted rounded-full">Orders</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/admin/dashboard">
              <Button variant="ghost" size="sm">Dashboard</Button>
            </Link>
            <Button variant="ghost" size="sm" onClick={() => { adminLogout(); navigate("/admin"); }}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Order Management</h1>
            <p className="text-sm text-muted-foreground">{orders.length} total orders</p>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-medium text-muted-foreground">Order ID</th>
                  <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Date</th>
                  <th className="text-left p-4 font-medium text-muted-foreground hidden sm:table-cell">Items</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Amount</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <>
                    <tr
                      key={order.orderId}
                      className="border-t border-border hover:bg-muted/30 transition-colors cursor-pointer"
                      onClick={() => setExpandedOrder(expandedOrder === order.orderId ? null : order.orderId)}
                    >
                      <td className="p-4">
                        <p className="font-medium text-foreground">{order.orderId}</p>
                        <p className="text-xs text-muted-foreground md:hidden">{formatDate(order.createdAt)}</p>
                      </td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">{formatDate(order.createdAt)}</td>
                      <td className="p-4 hidden sm:table-cell">
                        <div className="flex -space-x-2">
                          {order.items.slice(0, 3).map((item, i) => (
                            <img key={i} src={item.productImage} alt="" className="w-8 h-8 rounded-lg object-cover border-2 border-background" />
                          ))}
                          {order.items.length > 3 && (
                            <span className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-xs border-2 border-background">
                              +{order.items.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 font-semibold text-foreground">₹{order.totalAmount.toLocaleString()}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                          {statusOptions.find((s) => s.value === order.status)?.label || order.status}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                          {/* Status dropdown */}
                          <select
                            value={order.status}
                            onChange={(e) => {
                              const status = e.target.value as OrderStatus;
                              if (status === "shipped" && !order.trackingId) {
                                setTrackingModal(order);
                                setNewStatus(status);
                              } else {
                                handleUpdateStatus(order.orderId, status);
                              }
                            }}
                            className="px-2 py-1 rounded-lg border border-border bg-background text-foreground text-xs"
                          >
                            {statusOptions.map((opt) => (
                              <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                          </select>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setTrackingModal(order)}
                          >
                            <Truck className="h-4 w-4" />
                          </Button>
                          <button onClick={() => setExpandedOrder(expandedOrder === order.orderId ? null : order.orderId)}>
                            {expandedOrder === order.orderId ? (
                              <ChevronUp className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* Expanded Details */}
                    {expandedOrder === order.orderId && (
                      <tr key={`${order.orderId}-details`}>
                        <td colSpan={6} className="p-0">
                          <motion.div
                            className="bg-muted/20 p-6 border-t border-border"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              {/* Items */}
                              <div>
                                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                                  <Package className="h-4 w-4" /> Items
                                </h4>
                                <div className="space-y-2">
                                  {order.items.map((item, i) => (
                                    <div key={i} className="flex gap-3 items-center">
                                      <img src={item.productImage} alt="" className="w-10 h-10 rounded-lg object-cover" />
                                      <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-foreground truncate">{item.productName}</p>
                                        <p className="text-xs text-muted-foreground">Qty: {item.quantity} × ₹{item.price.toLocaleString()}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* Shipping */}
                              <div>
                                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                                  <MapPin className="h-4 w-4" /> Shipping Address
                                </h4>
                                <div className="text-sm text-muted-foreground space-y-0.5">
                                  <p className="font-medium text-foreground">{order.shippingDetails.name}</p>
                                  <p>{order.shippingDetails.address}</p>
                                  <p>{order.shippingDetails.city}, {order.shippingDetails.state} {order.shippingDetails.pincode}</p>
                                  <p>{order.shippingDetails.phone}</p>
                                </div>
                              </div>

                              {/* Tracking */}
                              <div>
                                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                                  <Eye className="h-4 w-4" /> Tracking Info
                                </h4>
                                {order.trackingId ? (
                                  <div className="text-sm space-y-1">
                                    <p className="text-muted-foreground">ID: <span className="font-mono text-foreground">{order.trackingId}</span></p>
                                    {order.courierName && (
                                      <p className="text-muted-foreground">Courier: <span className="text-foreground">{order.courierName}</span></p>
                                    )}
                                  </div>
                                ) : (
                                  <p className="text-sm text-muted-foreground">No tracking information yet</p>
                                )}

                                {/* Timeline */}
                                <div className="mt-4 space-y-2">
                                  {order.timeline.map((event, i) => (
                                    <div key={i} className="flex gap-2 text-xs">
                                      <div className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0" />
                                      <div>
                                        <p className="font-medium text-foreground capitalize">{event.status.replace("_", " ")}</p>
                                        <p className="text-muted-foreground">{formatDate(event.date)}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>

          {orders.length === 0 && (
            <div className="p-12 text-center">
              <Package className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No orders yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Tracking Modal */}
      <Dialog open={!!trackingModal} onOpenChange={() => setTrackingModal(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Update Tracking</DialogTitle>
            <DialogDescription>
              Add tracking information for order {trackingModal?.orderId}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Order Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Tracking ID</label>
              <Input
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="e.g. TRACK789456123"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Courier</label>
              <select
                value={courierName}
                onChange={(e) => setCourierName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
              >
                {courierOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setTrackingModal(null)}>Cancel</Button>
            <Button variant="hero" onClick={handleTrackingSubmit}>Update Tracking</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OrderManagement;
