import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { cn } from './ui/utils';

interface EnhancedCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  gradient?: boolean;
  neural?: boolean;
}

export function EnhancedCard({ 
  children, 
  className, 
  hover = true, 
  glow = false, 
  gradient = false,
  neural = false 
}: EnhancedCardProps) {
  return (
    <Card className={cn(
      "card-enhanced transition-all duration-300",
      hover && "hover:shadow-xl hover:-translate-y-1 hover:border-green-200/30",
      glow && "neural-glow",
      gradient && "bg-gradient-to-br from-white via-green-50/30 to-white",
      neural && "synapse-border",
      className
    )}>
      {children}
    </Card>
  );
}

interface EnhancedCardHeaderProps {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

export function EnhancedCardHeader({ children, className, icon, badge }: EnhancedCardHeaderProps) {
  return (
    <CardHeader className={cn("pb-3", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {icon && (
            <div className="p-2 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg">
              {icon}
            </div>
          )}
          <div>
            {children}
          </div>
        </div>
        {badge && (
          <div className="flex-shrink-0">
            {badge}
          </div>
        )}
      </div>
    </CardHeader>
  );
}

interface EnhancedCardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function EnhancedCardContent({ children, className }: EnhancedCardContentProps) {
  return (
    <CardContent className={cn("space-y-4", className)}>
      {children}
    </CardContent>
  );
}

// Progress Card with Neural Animation
interface ProgressCardProps {
  title: string;
  progress: number;
  icon?: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function ProgressCard({ title, progress, icon, description, children, className }: ProgressCardProps) {
  return (
    <EnhancedCard className={cn("relative overflow-hidden", className)} neural glow>
      {/* Progress bar at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-muted">
        <div 
          className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <EnhancedCardHeader
        icon={icon}
        badge={
          <div className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
            {progress}%
          </div>
        }
      >
        <CardTitle className="text-base">{title}</CardTitle>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </EnhancedCardHeader>
      
      {children && (
        <EnhancedCardContent>
          {children}
        </EnhancedCardContent>
      )}
      
      {/* Neural activity indicator */}
      <div className="absolute bottom-2 right-2 flex space-x-1">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className={`w-1 h-3 rounded-full transition-all duration-300 ${
              i < Math.floor(progress / 34) 
                ? 'bg-green-500 animate-pulse' 
                : 'bg-muted'
            }`}
            style={{
              animationDelay: `${i * 0.2}s`,
              animationDuration: '1.5s'
            }}
          />
        ))}
      </div>
    </EnhancedCard>
  );
}

// Stats Card with Enhanced Styling
interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  description?: string;
  className?: string;
}

export function StatsCard({ title, value, icon, trend, description, className }: StatsCardProps) {
  return (
    <EnhancedCard className={cn("relative", className)} hover>
      <EnhancedCardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            {description && (
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            )}
            {trend && (
              <div className={`flex items-center mt-2 text-xs ${
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d={
                    trend.isPositive 
                      ? "M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                      : "M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                  } clipRule="evenodd" />
                </svg>
                {trend.value}%
              </div>
            )}
          </div>
          <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
            {icon}
          </div>
        </div>
      </EnhancedCardContent>
    </EnhancedCard>
  );
}