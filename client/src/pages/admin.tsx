import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import DashboardStats from "@/components/admin/dashboard-stats";
import OrderManagement from "@/components/admin/order-management";
import SpecificationUpload from "@/components/admin/specification-upload";

export default function Admin() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-pakistan-700 text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h2 className="text-2xl font-bold">Admin Dashboard</h2>
          <Link 
            href="/"
            data-testid="link-back-to-shop"
            className="bg-cultural-gold text-pakistan-600 px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Shop</span>
          </Link>
        </div>
      </div>

      {/* Dashboard Stats */}
      <DashboardStats />

      {/* Order Management */}
      <div className="container mx-auto p-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <OrderManagement />
          </div>
          <div className="space-y-6">
            <SpecificationUpload />
          </div>
        </div>
      </div>
    </div>
  );
}
