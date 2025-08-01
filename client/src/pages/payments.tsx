import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, DollarSign, TrendingUp, Plus } from "lucide-react";
import { type Payment } from "@shared/schema";

export default function Payments() {
  const { data: payments = [], isLoading } = useQuery<Payment[]>({
    queryKey: ["/api/payments"],
  });

  return (
    <div>
      <Header 
        title="إدارة المدفوعات"
        subtitle="تتبع حالة المدفوعات وطرق الدفع المختلفة"
        primaryAction={{
          label: "إضافة دفعة",
          onClick: () => {},
          icon: Plus
        }}
      />

      <div className="p-6">
        {/* Payment Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center ml-4">
                  <DollarSign className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">إجمالي المدفوعات</p>
                  <p className="text-2xl font-bold text-gray-900">125,450 ر.س</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center ml-4">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">المدفوعات الشهرية</p>
                  <p className="text-2xl font-bold text-gray-900">28,750 ر.س</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center ml-4">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">معدل النمو</p>
                  <p className="text-2xl font-bold text-gray-900">+12.5%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>طرق الدفع المتاحة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 border border-gray-200 rounded-lg text-center">
                <CreditCard className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="font-medium">بطاقة ائتمان</p>
                <p className="text-sm text-gray-500">دفع إلكتروني</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg text-center">
                <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="font-medium">نقدي</p>
                <p className="text-sm text-gray-500">دفع مباشر</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg text-center">
                <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="font-medium">تحويل بنكي</p>
                <p className="text-sm text-gray-500">تحويل مصرفي</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg text-center">
                <CreditCard className="w-8 h-8 text-warning mx-auto mb-2" />
                <p className="font-medium">شيك</p>
                <p className="text-sm text-gray-500">دفع بالشيك</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Empty State */}
        <Card>
          <CardContent className="p-8 text-center">
            <CreditCard className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">إدارة المدفوعات</h3>
            <p className="text-gray-500 mb-4">تتبع جميع المدفوعات وحالتها من هنا</p>
            <Button>
              <Plus className="w-4 h-4 ml-2" />
              إضافة دفعة جديدة
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
