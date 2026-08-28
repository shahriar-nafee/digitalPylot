import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCards from "@/components/dashboard/StatsCards";
import BestSellerCard from "./components/dashboard/BestSellerCard";
import RecentTransactionsCard from "./components/dashboard/RecentTransactionsCard";
import SalesAnalyticsCard from "./components/dashboard/SalesAnalyticsCard";
import SalesByCountryCard from "./components/dashboard/SalesByCountryCard";

const bestSellers = [
  { id: 1, name: "Range Rover", price: 260, sales: 6547 },
  { id: 2, name: "Audi S3", price: 1474, sales: 3474 },
  { id: 3, name: "Blue Nissan", price: 8784, sales: 1478 },
  { id: 4, name: "Toyota Corolla", price: 3240, sales: 987 },
  { id: 5, name: "Compact car", price: 597, sales: 784 },
];

const recentTransactions = [
  {
    id: 1,
    itemName: "Range Rover",
    timeAgo: "15 Mins",
    paymentMethod: "Paypal",
    orderId: "416645453773",
    status: "Success",
    amount: 1099,
  },
  {
    id: 2,
    itemName: "Red Toyota",
    timeAgo: "15 Mins",
    paymentMethod: "Apple Pay",
    orderId: "147784454554",
    status: "Cancelled",
    amount: 600.55,
  },
  {
    id: 3,
    itemName: "blue Nissan",
    timeAgo: "15 Mins",
    paymentMethod: "Stripe",
    orderId: "147784454554",
    status: "Pending",
    amount: 200.1,
  },
  {
    id: 4,
    itemName: "Toyota Corolla",
    timeAgo: "15 Mins",
    paymentMethod: "PayU",
    orderId: "147784454554",
    status: "Success",
    amount: 1569,
  },
  {
    id: 5,
    itemName: "Range Rover",
    timeAgo: "15 Mins",
    paymentMethod: "Paytm",
    orderId: "147784454554",
    status: "Success",
    amount: 1478,
  },
];

const salesAnalytics = [
  { label: "Jan", value: 24500 },
  { label: "Feb", value: 31000 },
  { label: "Mar", value: 17500 },
  { label: "Apr", value: 21500 },
  { label: "May", value: 21000 },
  { label: "Jun", value: 29500 },
  { label: "July", value: 21000 },
  { label: "Aug", value: 20500 },
  { label: "Sep", value: 17800 },
];

const salesByCountry = [
  { id: "840", name: "United States", sales: 2100 },
  { id: "076", name: "Africa", sales: 3455 },
  { id: "180", name: "DR Congo", sales: 640 },
  { id: "682", name: "Saudi Arabia", sales: 890 },
  { id: "156", name: "China", sales: 1800 },
  { id: "360", name: "Indonesia", sales: 1250 },
];

export default function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <Navbar onToggleSidebar={() => setCollapsed((c) => !c)} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar collapsed={collapsed} />
        {collapsed === false && (
          <div
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setCollapsed(true)}
          />
        )}
        <main className="flex-1 overflow-y-auto ">
          <div className="flex flex-col gap-5 p-6">
            <DashboardHeader />
            <StatsCards />

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <BestSellerCard products={bestSellers} />
              <RecentTransactionsCard transactions={recentTransactions} />
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <SalesAnalyticsCard data={salesAnalytics} year="2023" />
              <SalesByCountryCard
                countries={salesByCountry}
                period="This Week"
                weeklyChangePercent={48}
                defaultSelectedId="076"
              />
            </div>
          </div>
          <div className="px-6 pt-1 pb-7 border-t-2">
            <div className="flex items-center justify-between">
              <p>2026 © All Right Reserved</p>
              <p>Designed & Developed </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
