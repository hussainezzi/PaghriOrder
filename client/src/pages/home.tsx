import { useState } from "react";
import { Link } from "wouter";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/ui/header";
import ProductGallery from "@/components/customer/product-gallery";
import OrderForm from "@/components/customer/order-form";
import OrderTracking from "@/components/customer/order-tracking";
import whitePagriImage from '@assets/IMG_20250505_210321_1754937311928.jpg';
import greenPagriImage from '@assets/IMG-20250420-WA0010_1754937312107.jpg';

export default function Home() {
  const [activeSection, setActiveSection] = useState<"products" | "orders">("products");

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-pakistan-600 text-white py-16 islamic-pattern">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Premium Handcrafted Turbans</h2>
          <p className="text-xl mb-8 text-cultural-cream">Traditional Pakistani Paghri with Modern Convenience</p>
          <div className="flex justify-center space-x-4">
            <div className="hidden md:block">
              <img 
                src={whitePagriImage} 
                alt="Traditional Pakistani pagri with white styling" 
                className="rounded-lg shadow-lg w-72 h-48 object-cover" 
              />
            </div>
            <div className="hidden md:block">
              <img 
                src={greenPagriImage} 
                alt="Green pagri with gold embroidery details" 
                className="rounded-lg shadow-lg w-72 h-48 object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            <button
              data-testid="button-products-tab"
              onClick={() => setActiveSection("products")}
              className={`py-4 px-6 font-semibold border-b-2 transition-colors ${
                activeSection === "products"
                  ? "border-pakistan-600 text-pakistan-600"
                  : "border-transparent text-gray-600 hover:text-pakistan-600"
              }`}
            >
              Customize Turban
            </button>
            <button
              data-testid="button-orders-tab"
              onClick={() => setActiveSection("orders")}
              className={`py-4 px-6 font-semibold border-b-2 transition-colors ${
                activeSection === "orders"
                  ? "border-pakistan-600 text-pakistan-600"
                  : "border-transparent text-gray-600 hover:text-pakistan-600"
              }`}
            >
              Track Orders
            </button>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      {activeSection === "products" && (
        <section id="products" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-center mb-12 text-pakistan-600">Customize Your Turban</h3>
            
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <ProductGallery />
              <OrderForm />
            </div>
          </div>
        </section>
      )}

      {activeSection === "orders" && (
        <section id="orders" className="py-16 bg-gray-50">
          <OrderTracking />
        </section>
      )}
      
      {/* Admin Access Footer */}
      <footer className="bg-pakistan-700 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="border-t border-pakistan-500 pt-6">
            <p className="text-cultural-cream mb-4">Business Owner?</p>
            <Link href="/admin">
              <Button 
                className="bg-cultural-gold text-pakistan-600 hover:bg-yellow-400 font-semibold"
                data-testid="button-admin-footer"
              >
                <Shield className="h-4 w-4 mr-2" />
                Access Owner Dashboard
              </Button>
            </Link>
            <p className="text-sm text-cultural-cream mt-4">
              Manage orders, track production status, and view business analytics
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
