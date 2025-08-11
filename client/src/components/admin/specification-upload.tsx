import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CloudUpload, Plus, Bell, FileText, BarChart } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function SpecificationUpload() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    fabric: "",
    price: "",
  });

  const createSpecMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest("POST", "/api/specifications", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/specifications"] });
      toast({
        title: "Specification Added",
        description: "New specification has been added successfully.",
      });
      setFormData({ name: "", fabric: "", price: "" });
    },
    onError: (error) => {
      toast({
        title: "Failed to Add",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.fabric || !formData.price) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    createSpecMutation.mutate({
      name: formData.name,
      fabric: formData.fabric,
      price: parseInt(formData.price),
    });
  };

  const quickActions = [
    { name: "Send Order Updates", icon: Bell, testId: "button-send-updates" },
    { name: "Export Orders", icon: FileText, testId: "button-export-orders" },
    { name: "View Reports", icon: BarChart, testId: "button-view-reports" },
  ];

  const recentActivities = [
    { action: "New order received", detail: "Order #TP001236 - 2 minutes ago", icon: "shopping-cart", color: "text-green-500" },
    { action: "Payment confirmed", detail: "Order #TP001234 - 15 minutes ago", icon: "credit-card", color: "text-blue-500" },
    { action: "Order completed", detail: "Order #TP001232 - 1 hour ago", icon: "check-circle", color: "text-green-500" },
  ];

  return (
    <>
      {/* Upload Specifications */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-pakistan-600">Upload New Specifications</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="design-images" className="block text-sm font-medium text-gray-700 mb-2">
                Design Images
              </Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-pakistan-500 transition-colors cursor-pointer">
                <CloudUpload className="h-8 w-8 text-gray-400 mb-2 mx-auto" />
                <p className="text-sm text-gray-600">Click to upload or drag & drop</p>
                <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
              </div>
            </div>
            
            <div>
              <Label htmlFor="spec-name">Specification Name</Label>
              <Input
                id="spec-name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Royal Blue Brocade"
                data-testid="input-spec-name"
              />
            </div>

            <div>
              <Label htmlFor="fabric-type">Fabric Type</Label>
              <Select
                onValueChange={(value) => setFormData({ ...formData, fabric: value })}
                value={formData.fabric}
              >
                <SelectTrigger data-testid="select-fabric-type">
                  <SelectValue placeholder="Select fabric" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cotton">Cotton</SelectItem>
                  <SelectItem value="silk">Silk</SelectItem>
                  <SelectItem value="brocade">Brocade</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="price">Price (PKR)</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="5000"
                data-testid="input-spec-price"
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full bg-pakistan-600 hover:bg-pakistan-700"
              disabled={createSpecMutation.isPending}
              data-testid="button-add-specification"
            >
              <Plus className="h-4 w-4 mr-2" />
              {createSpecMutation.isPending ? "Adding..." : "Add Specification"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-pakistan-600">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {quickActions.map((action) => (
              <Button
                key={action.name}
                variant="outline"
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50"
                data-testid={action.testId}
              >
                <span className="flex items-center">
                  <action.icon className="h-4 w-4 mr-3 text-pakistan-500" />
                  {action.name}
                </span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-pakistan-600">Recent Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div 
                key={index} 
                className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg"
                data-testid={`activity-${index}`}
              >
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-gray-600">{activity.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}