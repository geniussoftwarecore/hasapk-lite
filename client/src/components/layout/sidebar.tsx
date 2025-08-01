import { Link, useLocation } from "wouter";
import { Calculator, BarChart3, Package, FileText, Users, CreditCard, TrendingUp, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: BarChart3, label: "لوحة التحكم", href: "/" },
  { icon: Package, label: "المنتجات", href: "/products" },
  { icon: FileText, label: "الفواتير", href: "/invoices" },
  { icon: Users, label: "العملاء", href: "/customers" },
  { icon: CreditCard, label: "المدفوعات", href: "/payments" },
  { icon: TrendingUp, label: "التقارير", href: "/reports" },
  { icon: Settings, label: "الإعدادات", href: "/settings" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-white shadow-lg flex-shrink-0 border-l border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-10 h-10 bg-primary text-white rounded-lg flex items-center justify-center">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">حاسبك لايت</h1>
            <p className="text-sm text-gray-500">نظام المحاسبة الذكي</p>
          </div>
        </div>
      </div>
      
      <nav className="mt-6 px-4">
        {menuItems.map((item) => {
          const isActive = location === item.href || (item.href === "/" && location === "/dashboard");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-blue-50 hover:text-primary transition-colors mb-2 font-medium",
                isActive && "bg-blue-50 text-primary"
              )}
            >
              <item.icon className="ml-3 w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <Users className="w-4 h-4 text-gray-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">أحمد محمد</p>
            <p className="text-xs text-gray-500">مدير النظام</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
