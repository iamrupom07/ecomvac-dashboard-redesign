import {
  LayoutDashboard,
  PieChart,
  ShoppingBag,
  Layers,
  Package,
  ShoppingCart,
  RotateCcw,
  Users,
  Star,
  Ticket,
  Send,
  Settings,
  Users2,
  CreditCard,
} from "lucide-react";

export const SIDENAV_ITEMS = [
  {
    category: "Main",
    items: [
      { title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
      { title: "Analytics", icon: PieChart, path: "/dashboard/analytics" },
    ],
  },
  {
    category: "Catalog",
    items: [
      { title: "Products", icon: ShoppingBag, path: "/dashboard/products" },
      { title: "Categories", icon: Layers, path: "/dashboard/categories" },
      { title: "Inventory", icon: Package, path: "/dashboard/inventory" },
    ],
  },
  {
    category: "Orders",
    items: [
      { title: "Orders", icon: ShoppingCart, path: "/dashboard/orders" },
      { title: "Returns", icon: RotateCcw, path: "/dashboard/returns" },
    ],
  },
  {
    category: "Customers",
    items: [
      { title: "Customers", icon: Users, path: "/dashboard/customers" },
      { title: "Reviews", icon: Star, path: "/dashboard/reviews" },
    ],
  },
  {
    category: "Settings",
    items: [
      { title: "Settings", icon: Settings, path: "/dashboard/settings" },
      { title: "Billing", icon: CreditCard, path: "/dashboard/billing" },
    ],
  },
];
