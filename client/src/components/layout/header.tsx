import { Button } from "@/components/ui/button";
import { Download, Plus } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
    icon?: React.ComponentType<{ className?: string }>;
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
    icon?: React.ComponentType<{ className?: string }>;
  };
}

export function Header({ title, subtitle, primaryAction, secondaryAction }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <p className="text-gray-600 mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-4 space-x-reverse">
          {primaryAction && (
            <Button onClick={primaryAction.onClick} className="flex items-center space-x-2 space-x-reverse">
              {primaryAction.icon && <primaryAction.icon className="w-4 h-4" />}
              <span>{primaryAction.label}</span>
            </Button>
          )}
          {secondaryAction && (
            <Button 
              variant="outline" 
              onClick={secondaryAction.onClick}
              className="flex items-center space-x-2 space-x-reverse"
            >
              {secondaryAction.icon && <secondaryAction.icon className="w-4 h-4" />}
              <span>{secondaryAction.label}</span>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
