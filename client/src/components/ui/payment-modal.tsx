import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Smartphone } from "lucide-react";
import type { InsertOrder } from "@shared/schema";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
  orderData: InsertOrder | null;
  isProcessing: boolean;
}

export default function PaymentModal({
  isOpen,
  onClose,
  onPaymentComplete,
  orderData,
  isProcessing,
}: PaymentModalProps) {
  const [paymentData, setPaymentData] = useState({
    accountNumber: "",
    pin: "",
  });

  const handlePayment = () => {
    // Simulate payment processing
    setTimeout(() => {
      onPaymentComplete();
      setPaymentData({ accountNumber: "", pin: "" });
    }, 2000);
  };

  if (!orderData) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md" data-testid="modal-payment">
        <DialogHeader>
          <div className="text-center mb-6">
            <Smartphone className="h-12 w-12 text-green-600 mb-4 mx-auto" />
            <DialogTitle className="text-2xl font-bold text-pakistan-600">
              {orderData.paymentMethod === "easypaisa" ? "EasyPaisa" : 
               orderData.paymentMethod === "jazzcash" ? "JazzCash" : "Bank"} Payment
            </DialogTitle>
            <p className="text-gray-600">Complete your advance payment</p>
          </div>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span>Order Total:</span>
              <span className="font-semibold" data-testid="text-payment-total">
                PKR {orderData.totalPrice.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Advance Payment:</span>
              <span className="font-bold text-green-600" data-testid="text-payment-advance">
                PKR {orderData.advancePayment.toLocaleString()}
              </span>
            </div>
          </div>
          
          <div>
            <Label htmlFor="account-number" className="block text-sm font-medium text-gray-700 mb-2">
              {orderData.paymentMethod === "bank" ? "Account Number" : `${orderData.paymentMethod} Account Number`}
            </Label>
            <Input
              id="account-number"
              type="tel"
              value={paymentData.accountNumber}
              onChange={(e) => setPaymentData({ ...paymentData, accountNumber: e.target.value })}
              placeholder={orderData.paymentMethod === "bank" ? "1234567890" : "03XX XXXXXXX"}
              data-testid="input-account-number"
            />
          </div>
          
          <div>
            <Label htmlFor="pin" className="block text-sm font-medium text-gray-700 mb-2">
              {orderData.paymentMethod === "bank" ? "Online Banking PIN" : "Transaction PIN"}
            </Label>
            <Input
              id="pin"
              type="password"
              value={paymentData.pin}
              onChange={(e) => setPaymentData({ ...paymentData, pin: e.target.value })}
              placeholder="****"
              data-testid="input-payment-pin"
            />
          </div>
          
          <div className="flex space-x-4 mt-6">
            <Button 
              variant="outline" 
              onClick={onClose} 
              className="flex-1"
              disabled={isProcessing}
              data-testid="button-cancel-payment"
            >
              Cancel
            </Button>
            <Button 
              onClick={handlePayment} 
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={isProcessing || !paymentData.accountNumber || !paymentData.pin}
              data-testid="button-confirm-payment"
            >
              {isProcessing ? "Processing..." : "Pay Now"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}