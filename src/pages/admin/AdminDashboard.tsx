import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Package, ShoppingBag, Users, TrendingUp, Plus, LogOut, ArrowRight, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/contexts/AdminContext";

const AdminDashboard = () => {
  const { isAdminLoggedIn, adminLogout, products, orders } = useAdmin();
  const navigate = useNavigate();

  if (!isAdminLoggedIn) {
    navigate("/admin");
    return null;
  }

  const activeProducts = products.filter((p) => p.status === "active").length;
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const stats = [
    { label: "Total Products", value: products.length, icon: Package, color: "bg-primary/10 text-primary" },
    { label: "Active Products", value: activeProducts, icon: ShoppingBag, color: "bg-lavender-soft text-lavender-deep" },
    { label: "Total Orders", value: totalOrders, icon: TrendingUp, color: "bg-gold/10 text-foreground" },
    { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, icon: Users, color: "bg-rose-soft text-foreground" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="font-display text-xl font-bold text-gradient">EMENSE</Link>
            <span className="text-sm text-muted-foreground px-2 py-0.5 bg-muted rounded-full">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/"><Button variant="ghost" size="sm">View Store</Button></Link>
            <Button variant="ghost" size="sm" onClick={() => { adminLogout(); navigate("/admin"); }}>
              <LogOut className="h-4 w-4 mr-2" />Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <motion.div className="flex items-center justify-between mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back to EMENSE Admin</p>
          </div>
          <div className="flex gap-3">
            <Link to="/admin/orders"><Button variant="outline"><ClipboardList className="h-4 w-4" />Manage Orders</Button></Link>
            <Link to="/admin/products"><Button variant="hero"><Plus className="h-4 w-4" />Manage Products</Button></Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, index) => (
            <motion.div key={stat.label} className="bg-card rounded-2xl border border-border p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-4`}><stat.icon className="h-6 w-6" /></div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Link to="/admin/products" className="block bg-card rounded-2xl border border-border p-6 hover:shadow-card transition-all group">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Product Management</h3>
              <p className="text-sm text-muted-foreground mb-4">Add, edit, or remove products from your store</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">Go to Products <ArrowRight className="h-4 w-4" /></span>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <Link to="/admin/orders" className="block bg-card rounded-2xl border border-border p-6 hover:shadow-card transition-all group">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Order Management</h3>
              <p className="text-sm text-muted-foreground mb-4">Update order status, add tracking info</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">Go to Orders <ArrowRight className="h-4 w-4" /></span>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <div className="bg-card rounded-2xl border border-border p-6">
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">Recent Orders</h3>
              <div className="space-y-3 mt-4">
                {orders.slice(0, 3).map((order) => (
                  <div key={order.orderId} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium text-foreground">{order.orderId}</p>
                      <p className="text-xs text-muted-foreground">{order.items.length} item{order.items.length > 1 ? "s" : ""}</p>
                    </div>
                    <span className="font-semibold text-foreground">₹{order.totalAmount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
