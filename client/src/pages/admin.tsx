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
        <div className="mb-6">
          <div className="bg-cultural-cream rounded-lg p-4 border border-pakistan-200">
            <h3 className="text-lg font-semibold text-pakistan-600 mb-2">Order Status Overview</h3>
            <p className="text-sm text-gray-600 mb-3">
              Track your orders through the complete workflow: Making → Drying → Shipped → Received
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <div className="font-medium text-blue-800">Making</div>
                <div className="text-blue-600">Crafting in progress</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 text-center">
                <div className="font-medium text-orange-800">Drying</div>
                <div className="text-orange-600">Drying & finishing</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 text-center">
                <div className="font-medium text-purple-800">Shipped</div>
                <div className="text-purple-600">On the way</div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="font-medium text-green-800">Received</div>
                <div className="text-green-600">Delivered</div>
              </div>
            </div>
          </div>
        </div>
        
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
