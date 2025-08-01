import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatisticsCardProps {
  title: string;
  value: string;
  change?: string;
  changeLabel?: string;
  icon: LucideIcon;
  color: "blue" | "green" | "yellow" | "purple" | "red";
}

const colorClasses = {
  blue: "bg-blue-100 text-primary",
  green: "bg-green-100 text-accent",
  yellow: "bg-yellow-100 text-warning",
  purple: "bg-purple-100 text-purple-600",
  red: "bg-red-100 text-destructive",
};

export function StatisticsCard({ title, value, change, changeLabel, icon: Icon, color }: StatisticsCardProps) {
  return (
    <Card className="border border-gray-100">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
            {change && changeLabel && (
              <div className="flex items-center mt-2">
                <span className={`text-sm ${change.startsWith('+') ? 'text-accent' : change.startsWith('-') ? 'text-warning' : 'text-gray-500'}`}>
                  {change}
                </span>
                <span className="text-xs text-gray-500 mr-2">{changeLabel}</span>
              </div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
