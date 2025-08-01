import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Header } from "@/components/layout/header";
import { DataTable } from "@/components/ui/data-table";
import { ProductForm } from "@/components/forms/product-form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Edit, Trash2, Package, Search } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { type ProductWithStock } from "@shared/schema";

export default function Products() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const { toast } = useToast();

  const { data: products = [], isLoading } = useQuery<ProductWithStock[]>({
    queryKey: ["/api/products"],
  });

  const createProductMutation = useMutation({
    mutationFn: async (data: any) => {
      await apiRequest("POST", "/api/products", {
        ...data,
        price: data.price,
        stock: parseInt(data.stock),
        minStock: parseInt(data.minStock || "5"),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      setIsAddModalOpen(false);
      toast({
        title: "تم إضافة المنتج بنجاح",
        description: "تم إضافة المنتج الجديد إلى قاعدة البيانات",
      });
    },
    onError: () => {
      toast({
        title: "خطأ في إضافة المنتج",
        description: "حدث خطأ أثناء إضافة المنتج. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "تم حذف المنتج",
        description: "تم حذف المنتج بنجاح من قاعدة البيانات",
      });
    },
    onError: () => {
      toast({
        title: "خطأ في حذف المنتج",
        description: "حدث خطأ أثناء حذف المنتج. يرجى المحاولة مرة أخرى.",
        variant: "destructive",
      });
    },
  });

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !categoryFilter || categoryFilter === "all" || product.category === categoryFilter;
    const matchesStock = !stockFilter || stockFilter === "all" || product.stockStatus === stockFilter;
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  const categories = [...new Set(products.map(p => p.category))];

  const getStockBadge = (product: ProductWithStock) => {
    const variants = {
      available: "default",
      low: "secondary",
      out: "destructive",
    } as const;

    const labels = {
      available: "متوفر",
      low: "مخزون منخفض", 
      out: "غير متوفر",
    };

    return (
      <Badge variant={variants[product.stockStatus]}>
        {labels[product.stockStatus]}
      </Badge>
    );
  };

  const columns = [
    {
      key: "name",
      label: "المنتج",
      render: (_, product: ProductWithStock) => (
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center ml-3">
            <Package className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900">{product.name}</div>
            <div className="text-sm text-gray-500">SKU: {product.sku}</div>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      label: "التصنيف",
      render: (category: string) => (
        <Badge variant="outline">{category}</Badge>
      ),
    },
    {
      key: "price",
      label: "السعر",
      render: (price: string) => `${price} ر.س`,
    },
    {
      key: "stock",
      label: "المخزون",
      render: (stock: number) => stock.toString(),
    },
    {
      key: "stockStatus",
      label: "الحالة",
      render: (_, product: ProductWithStock) => getStockBadge(product),
    },
    {
      key: "actions",
      label: "الإجراءات",
      render: (_, product: ProductWithStock) => (
        <div className="flex space-x-2 space-x-reverse">
          <Button variant="ghost" size="sm">
            <Edit className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => deleteProductMutation.mutate(product.id)}
            disabled={deleteProductMutation.isPending}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Header 
        title="إدارة المنتجات"
        subtitle="إدارة قائمة المنتجات والمخزون"
        primaryAction={{
          label: "إضافة منتج",
          onClick: () => setIsAddModalOpen(true),
          icon: Plus
        }}
      />

      <div className="p-6">
        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="البحث في المنتجات..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10"
                  />
                </div>
              </div>
              <div className="md:w-48">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="جميع التصنيفات" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع التصنيفات</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="md:w-48">
                <Select value={stockFilter} onValueChange={setStockFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="حالة المخزون" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">جميع المنتجات</SelectItem>
                    <SelectItem value="available">متوفر</SelectItem>
                    <SelectItem value="low">مخزون منخفض</SelectItem>
                    <SelectItem value="out">غير متوفر</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <DataTable
          data={filteredProducts}
          columns={columns}
          isLoading={isLoading}
        />

        {/* Add Product Modal */}
        <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>إضافة منتج جديد</DialogTitle>
            </DialogHeader>
            <ProductForm
              onSubmit={(data) => createProductMutation.mutate(data)}
              onCancel={() => setIsAddModalOpen(false)}
              isLoading={createProductMutation.isPending}
            />
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
