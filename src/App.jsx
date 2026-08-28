import { useState } from "react";
import {
  bestSellers,
  recentTransactions,
  salesAnalytics,
  salesByCountry,
} from "@/data/dashboardData";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCards from "@/components/dashboard/StatsCards";
import BestSellerCard from "@/components/dashboard/BestSellerCard";
import RecentTransactionsCard from "@/components/dashboard/RecentTransactionsCard";
import SalesAnalyticsCard from "@/components/dashboard/SalesAnalyticsCard";
import SalesByCountryCard from "@/components/dashboard/SalesByCountryCard";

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
