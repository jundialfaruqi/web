"use client";

import { useState, useEffect } from "react";
import { UserProfileCard } from "@/components/dashboard/user-profile-card";
import { WelcomeSection } from "@/components/dashboard/welcome-section";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { ActivitySection } from "@/components/dashboard/activity-section";

interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Get user data from localStorage (set by layout)
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p>Loading user data...</p>
      </div>
    );
  }

  return (
    <>
      {/* User Profile Card */}
      <UserProfileCard user={user} />

      {/* Welcome Section */}
      <WelcomeSection />
      
      {/* Stats Cards */}
      <StatsCards />
      
      {/* Recent Activity and Quick Actions */}
      <ActivitySection />
    </>
  );
}