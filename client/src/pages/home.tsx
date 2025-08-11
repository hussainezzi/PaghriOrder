import { useState } from "react";
import Header from "@/components/ui/header";
import ProductGallery from "@/components/customer/product-gallery";
import OrderForm from "@/components/customer/order-form";
import OrderTracking from "@/components/customer/order-tracking";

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
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                alt="Traditional Pakistani turbans" 
                className="rounded-lg shadow-lg" 
              />
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                alt="Green silk turban with gold details" 
                className="rounded-lg shadow-lg" 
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
    </div>
  );
}
