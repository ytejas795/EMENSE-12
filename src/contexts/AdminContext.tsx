import { createContext, useContext, useState, ReactNode } from "react";
import { Product, Order, OrderStatus } from "@/types/product";
import { allProducts as initialProducts, mockOrders as initialOrders } from "@/data/products";

interface AdminContextType {
  isAdminLoggedIn: boolean;
  adminLogin: (email: string, password: string) => boolean;
  adminLogout: () => void;
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  orders: Order[];
  updateOrderStatus: (orderId: string, status: OrderStatus, trackingId?: string, courierName?: string) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);

  const adminLogin = (email: string, password: string) => {
    if (email === "admin@emense.com" && password === "admin123") {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, trackingId?: string, courierName?: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.orderId !== orderId) return order;

        const statusMessages: Record<OrderStatus, string> = {
          placed: "Order placed successfully",
          confirmed: "Order confirmed by seller",
          packed: "Package ready for dispatch",
          shipped: `Shipped via ${courierName || "courier"}`,
          out_for_delivery: "Out for delivery in your area",
          delivered: "Delivered successfully",
        };

        // Check if this status already exists in timeline
        const hasStatus = order.timeline.some((t) => t.status === status);
        const newTimeline = hasStatus
          ? order.timeline
          : [
              ...order.timeline,
              {
                status,
                date: new Date().toISOString(),
                description: statusMessages[status],
              },
            ];

        return {
          ...order,
          status,
          timeline: newTimeline,
          ...(trackingId ? { trackingId } : {}),
          ...(courierName ? { courierName } : {}),
        };
      })
    );
  };

  return (
    <AdminContext.Provider
      value={{
        isAdminLoggedIn,
        adminLogin,
        adminLogout,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        orders,
        updateOrderStatus,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error("useAdmin must be used within AdminProvider");
  return context;
};
