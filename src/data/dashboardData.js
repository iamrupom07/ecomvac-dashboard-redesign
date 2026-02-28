export const kpiData = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    trend: "+20.1%",
    trendUp: true,
    icon: "DollarSign",
  },
  {
    title: "Total Orders",
    value: "2,345",
    trend: "+15.2%",
    trendUp: true,
    icon: "ShoppingCart",
  },
  {
    title: "Total Customers",
    value: "1,203",
    trend: "+10.5%",
    trendUp: true,
    icon: "Users",
  },
  {
    title: "Total Products",
    value: "450",
    trend: "+2.4%",
    trendUp: true,
    icon: "Package",
  },
  {
    title: "Pending Orders",
    value: "45",
    trend: "-5.1%",
    trendUp: false,
    icon: "Clock",
  },
  {
    title: "Revenue Growth",
    value: "12%",
    trend: "+1.2%",
    trendUp: true,
    icon: "TrendingUp",
  },
];

export const revenueData = [
  { name: "Jan", revenue: 4000 },
  { name: "Feb", revenue: 3000 },
  { name: "Mar", revenue: 5000 },
  { name: "Apr", revenue: 2780 },
  { name: "May", revenue: 1890 },
  { name: "Jun", revenue: 2390 },
  { name: "Jul", revenue: 3490 },
  { name: "Aug", revenue: 5200 },
  { name: "Sep", revenue: 6100 },
  { name: "Oct", revenue: 4500 },
  { name: "Nov", revenue: 7200 },
  { name: "Dec", revenue: 6500 },
];

export const orderStatusData = [
  { name: "Pending", value: 40, color: "#F59E0B" }, // Amber
  { name: "Processing", value: 80, color: "#3B82F6" }, // Blue
  { name: "Shipped", value: 120, color: "#6366F1" }, // Indigo
  { name: "Delivered", value: 300, color: "#10B981" }, // Emerald
  { name: "Cancelled", value: 20, color: "#EF4444" }, // Red
];

export const recentOrders = [
  {
    id: "#ORD-001",
    customer: "Alice Johnson",
    date: "2023-10-25",
    amount: "$120.50",
    status: "Delivered",
    payment: "Paid",
  },
  {
    id: "#ORD-002",
    customer: "Bob Smith",
    date: "2023-10-24",
    amount: "$85.00",
    status: "Processing",
    payment: "Paid",
  },
  {
    id: "#ORD-003",
    customer: "Charlie Brown",
    date: "2023-10-24",
    amount: "$230.00",
    status: "Pending",
    payment: "Unpaid",
  },
  {
    id: "#ORD-004",
    customer: "Diana Prince",
    date: "2023-10-23",
    amount: "$50.00",
    status: "Shipped",
    payment: "Paid",
  },
  {
    id: "#ORD-005",
    customer: "Evan Wright",
    date: "2023-10-23",
    amount: "$310.20",
    status: "Cancelled",
    payment: "Refunded",
  },
];

export const topProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    sold: 1200,
    revenue: "$120,000",
    img: "https://placehold.co/50x50",
    progress: 90,
  },
  {
    id: 2,
    name: "Smart Watch Gen 5",
    sold: 950,
    revenue: "$285,000",
    img: "https://placehold.co/50x50",
    progress: 75,
  },
  {
    id: 3,
    name: "Ergonomic Chair",
    sold: 600,
    revenue: "$180,000",
    img: "https://placehold.co/50x50",
    progress: 60,
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    sold: 450,
    revenue: "$67,500",
    img: "https://placehold.co/50x50",
    progress: 45,
  },
  {
    id: 5,
    name: "Laptop Stand",
    sold: 300,
    revenue: "$15,000",
    img: "https://placehold.co/50x50",
    progress: 30,
  },
];

export const salesByCategory = [
  { name: "Electronics", value: 4000 },
  { name: "Fashion", value: 3000 },
  { name: "Home", value: 2000 },
  { name: "Beauty", value: 2780 },
  { name: "Accessories", value: 1890 },
];

export const lowStockData = [
  { id: 1, name: "Gaming Mouse", stock: 3 },
  { id: 2, name: "USB-C Cable (2m)", stock: 8 },
  { id: 3, name: "Note Pad", stock: 2 },
  { id: 4, name: "Screen Cleaner", stock: 5 },
];

export const customerGrowthData = [
  { name: "W1", users: 20 },
  { name: "W2", users: 45 },
  { name: "W3", users: 70 },
  { name: "W4", users: 120 },
];
