import { Link } from "wouter";
import { Crown, Menu, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-pakistan-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Crown className="text-cultural-gold text-2xl h-8 w-8" />
            <h1 className="text-2xl font-bold">Paghri Palace</h1>
            <span className="text-cultural-cream text-sm">Premium Turban Maker</span>
          </div>
          <nav className="hidden md:flex space-x-6 items-center">
            <a href="#products" className="hover:text-cultural-gold transition-colors">Products</a>
            <a href="#orders" className="hover:text-cultural-gold transition-colors">My Orders</a>
            <a href="#contact" className="hover:text-cultural-gold transition-colors">Contact</a>
            <Link href="/admin">
              <Button 
                data-testid="button-admin"
                className="bg-cultural-gold text-pakistan-600 hover:bg-yellow-400"
              >
                <Shield className="h-4 w-4 mr-2" />
                Admin
              </Button>
            </Link>
          </nav>
          <button className="md:hidden text-white" data-testid="button-mobile-menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
