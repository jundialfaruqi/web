"use client";

import { Bell, Calendar, TrendingUp } from "lucide-react";

export function WelcomeSection() {
  return (
    <div className="grid auto-rows-min gap-4 md:grid-cols-3">
      <div className="aspect-video rounded-xl bg-muted/50 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Welcome Back!</h2>
            <p className="text-muted-foreground">Here's what's happening today</p>
          </div>
          <Bell className="h-8 w-8 text-blue-500" />
        </div>
      </div>
      <div className="aspect-video rounded-xl bg-muted/50 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Today&apos;s Tasks</h3>
            <p className="text-2xl font-bold text-green-600">12</p>
          </div>
          <Calendar className="h-8 w-8 text-green-500" />
        </div>
      </div>
      <div className="aspect-video rounded-xl bg-muted/50 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Performance</h3>
            <p className="text-2xl font-bold text-blue-600">+15%</p>
          </div>
          <TrendingUp className="h-8 w-8 text-blue-500" />
        </div>
      </div>
    </div>
  );
}