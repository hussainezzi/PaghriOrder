import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertOrderSchema, type InsertOrder } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ShoppingCart } from "lucide-react";
import PaymentModal from "@/components/ui/payment-modal";
import { useToast } from "@/hooks/use-toast";

const fabricPrices = {
  cotton: 2500,
  silk: 4500,
  brocade: 6500,
};

const colors = [
  { name: "white", value: "white", class: "bg-white border-gray-300" },
  { name: "green", value: "green", class: "bg-pakistan-500" },
  { name: "blue", value: "blue", class: "bg-blue-600" },
  { name: "orange", value: "orange", class: "bg-orange-500" },
  { name: "maroon", value: "maroon", class: "bg-red-800" },
  { name: "black", value: "black", class: "bg-gray-900" },
  { name: "gold", value: "gold", class: "bg-cultural-gold" },
  { name: "navy", value: "navy", class: "bg-blue-900" },
];

export default function OrderForm() {
  const { toast } = useToast();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [orderData, setOrderData] = useState<InsertOrder | null>(null);
  const [totalPrice, setTotalPrice] = useState(2500);

  const form = useForm<InsertOrder>({
    resolver: zodResolver(insertOrderSchema),
    defaultValues: {
      color: "",
      size: "",
      fabric: "",
      specialInstructions: "",
      customerName: "",
      customerPhone: "",
      customerAddress: "",
      paymentMethod: "",
      totalPrice: 2500,
      advancePayment: 1250,
    },
  });

  const createOrderMutation = useMutation({
    mutationFn: async (data: InsertOrder) => {
      const response = await apiRequest("POST", "/api/orders", data);
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      toast({
        title: "Order Placed Successfully!",
        description: `Order ID: ${data.id}. You will receive confirmation shortly.`,
      });
      form.reset();
      setShowPaymentModal(false);
    },
    onError: (error) => {
      toast({
        title: "Order Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const watchFabric = form.watch("fabric");

  // Update price when fabric changes
  React.useEffect(() => {
    if (watchFabric && fabricPrices[watchFabric as keyof typeof fabricPrices]) {
      const price = fabricPrices[watchFabric as keyof typeof fabricPrices];
      setTotalPrice(price);
      form.setValue("totalPrice", price);
      form.setValue("advancePayment", Math.floor(price * 0.5));
    }
  }, [watchFabric, form]);

  const onSubmit = (data: InsertOrder) => {
    setOrderData(data);
    setShowPaymentModal(true);
  };

  const handlePaymentComplete = () => {
    if (orderData) {
      createOrderMutation.mutate(orderData);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-8 border border-cultural-gold">
        <h4 className="text-2xl font-bold mb-6 text-pakistan-600">Order Your Custom Turban</h4>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Color Selection */}
            <FormField
              control={form.control}
              name="color"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Color (Cap Base)</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="grid grid-cols-4 gap-3"
                    >
                      {colors.map((color) => (
                        <div key={color.value} className="relative">
                          <RadioGroupItem
                            value={color.value}
                            id={color.value}
                            className="sr-only"
                            data-testid={`radio-color-${color.value}`}
                          />
                          <Label
                            htmlFor={color.value}
                            className={`block w-12 h-12 ${color.class} border-2 rounded-full cursor-pointer hover:border-pakistan-500 transition-colors ${
                              field.value === color.value ? "border-pakistan-700 border-4" : "border-gray-300"
                            }`}
                          />
                        </div>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Size Selection */}
            <FormField
              control={form.control}
              name="size"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Turban Size</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-size">
                        <SelectValue placeholder="Select Size" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="small">Small (21-22 inches)</SelectItem>
                      <SelectItem value="medium">Medium (22-23 inches)</SelectItem>
                      <SelectItem value="large">Large (23-24 inches)</SelectItem>
                      <SelectItem value="xlarge">Extra Large (24-25 inches)</SelectItem>
                      <SelectItem value="custom">Custom Size</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Fabric Type */}
            <FormField
              control={form.control}
              name="fabric"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fabric Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="space-y-3"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="cotton" id="cotton" data-testid="radio-fabric-cotton" />
                        <Label htmlFor="cotton">Premium Cotton - PKR 2,500</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="silk" id="silk" data-testid="radio-fabric-silk" />
                        <Label htmlFor="silk">Pure Silk - PKR 4,500</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="brocade" id="brocade" data-testid="radio-fabric-brocade" />
                        <Label htmlFor="brocade">Silk Brocade - PKR 6,500</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Special Instructions */}
            <FormField
              control={form.control}
              name="specialInstructions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Special Instructions</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Any specific requirements or embroidery requests..."
                      data-testid="textarea-special-instructions"
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Customer Details */}
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="customerName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input data-testid="input-customer-name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customerPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="+92 300 1234567"
                        data-testid="input-customer-phone"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="customerAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Delivery Address</FormLabel>
                  <FormControl>
                    <Textarea data-testid="textarea-customer-address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Price Display */}
            <div className="bg-cultural-cream p-4 rounded-lg">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total Price:</span>
                <span className="text-pakistan-600" data-testid="text-total-price">
                  PKR {totalPrice.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
                <span>Advance Payment (50%):</span>
                <span data-testid="text-advance-payment">PKR {Math.floor(totalPrice * 0.5).toLocaleString()}</span>
              </div>
            </div>

            {/* Payment Method */}
            <FormField
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Payment Method</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="space-y-3"
                    >
                      <div className="flex items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <RadioGroupItem value="easypaisa" id="easypaisa" data-testid="radio-payment-easypaisa" />
                        <Label htmlFor="easypaisa" className="ml-3 flex items-center">
                          <span className="ml-2">EasyPaisa</span>
                        </Label>
                      </div>
                      <div className="flex items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <RadioGroupItem value="jazzcash" id="jazzcash" data-testid="radio-payment-jazzcash" />
                        <Label htmlFor="jazzcash" className="ml-3 flex items-center">
                          <span className="ml-2">JazzCash</span>
                        </Label>
                      </div>
                      <div className="flex items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                        <RadioGroupItem value="bank" id="bank" data-testid="radio-payment-bank" />
                        <Label htmlFor="bank" className="ml-3 flex items-center">
                          <span className="ml-2">Bank Transfer</span>
                        </Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full bg-pakistan-600 text-white py-4 hover:bg-pakistan-700 flex items-center justify-center space-x-2"
              data-testid="button-place-order"
              disabled={createOrderMutation.isPending}
            >
              <ShoppingCart className="h-5 w-5" />
              <span>{createOrderMutation.isPending ? "Processing..." : "Place Order & Pay Advance"}</span>
            </Button>
          </form>
        </Form>
      </div>

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPaymentComplete={handlePaymentComplete}
        orderData={orderData}
        isProcessing={createOrderMutation.isPending}
      />
    </>
  );
}
