'use client';

import { useState } from 'react';
import { useLocale } from '@/hooks/use-locale';
import { Users, MapPin, CreditCard, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

export default function AdminPage() {
  const { t } = useLocale();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'routes' | 'subscriptions'>('overview');

  // Mock data for dashboard
  const stats = {
    totalUsers: 12450,
    activeUsers: 3200,
    totalRoutes: 89500,
    revenue: 156000,
    avgResponseTime: '180ms',
    predictionAccuracy: '94.2%',
  };

  const recentUsers = [
    { id: 1, name: 'Rahim Ahmed', email: 'rahim@example.com', plan: 'Pro', joined: '2 days ago' },
    { id: 2, name: 'Fatima Khan', email: 'fatima@example.com', plan: 'Basic', joined: '3 days ago' },
    { id: 3, name: 'Karim Ullah', email: 'karim@example.com', plan: 'Free', joined: '1 week ago' },
    { id: 4, name: 'Nasrin Sultana', email: 'nasrin@example.com', plan: 'Family', joined: '2 weeks ago' },
  ];

  const topRoutes = [
    { id: 1, from: 'Gulistan', to: 'Mohakhali', searches: 1250, avgTime: '52 min' },
    { id: 2, from: 'Farmgate', to: 'Savar', searches: 980, avgTime: '68 min' },
    { id: 3, from: 'Mirpur', to: 'Airport', searches: 870, avgTime: '45 min' },
    { id: 4, from: 'Uttara', to: 'Niketon', searches: 750, avgTime: '38 min' },
    { id: 5, from: 'Kamalapur', to: 'Paltan', searches: 620, avgTime: '22 min' },
  ];

  const alerts = [
    { id: 1, type: 'warning', message: 'High traffic on Mirpur-Dhanmondi route', time: '1 hour ago' },
    { id: 2, type: 'error', message: 'Bus GPS signal lost on Route 293', time: '2 hours ago' },
    { id: 3, type: 'info', message: 'New user registration spike detected', time: '3 hours ago' },
  ];

  return (
    <div className="flex-1 flex flex-col py-8 px-4">
      <div className="mx-auto max-w-7xl w-full">
        <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b">
          {(['overview', 'users', 'routes', 'subscriptions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">Total Users</span>
                </div>
                <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
                <div className="text-xs text-success-500">+12% this month</div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm">Monthly Revenue</span>
                </div>
                <div className="text-2xl font-bold">৳{stats.revenue.toLocaleString()}</div>
                <div className="text-xs text-success-500">+8% this month</div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">Total Routes</span>
                </div>
                <div className="text-2xl font-bold">{stats.totalRoutes.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Last 30 days</div>
              </div>
              <div className="card p-4">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Avg Response</span>
                </div>
                <div className="text-2xl font-bold">{stats.avgResponseTime}</div>
                <div className="text-xs text-success-500">Within target</div>
              </div>
            </div>

            {/* Charts Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4">User Growth</h3>
                <div className="h-64 bg-muted/50 rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Chart placeholder</p>
                </div>
              </div>
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
                <div className="h-64 bg-muted/50 rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Chart placeholder</p>
                </div>
              </div>
            </div>

            {/* Alerts */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning-500" />
                Active Alerts
              </h3>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-lg ${
                      alert.type === 'error'
                        ? 'bg-red-500/10 text-red-500'
                        : alert.type === 'warning'
                        ? 'bg-yellow-500/10 text-yellow-500'
                        : 'bg-blue-500/10 text-blue-500'
                    }`}
                  >
                    <div className="font-medium">{alert.message}</div>
                    <div className="text-xs mt-1 opacity-75">{alert.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="card overflow-hidden">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Users</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">Email</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Plan</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Joined</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((user) => (
                      <tr key={user.id} className="border-b last:border-0 hover:bg-muted/50">
                        <td className="py-3 px-4">{user.name}</td>
                        <td className="py-3 px-4 text-muted-foreground hidden sm:table-cell">{user.email}</td>
                        <td className="py-3 px-4">
                          <span className={`badge ${
                            user.plan === 'Pro' ? 'bg-primary/10 text-primary' :
                            user.plan === 'Basic' ? 'bg-blue-500/10 text-blue-500' :
                            user.plan === 'Family' ? 'bg-purple-500/10 text-purple-500' :
                            'bg-gray-500/10 text-gray-500'
                          }`}>
                            {user.plan}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">{user.joined}</td>
                        <td className="py-3 px-4">
                          <button className="btn btn-outline btn-sm">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Routes Tab */}
        {activeTab === 'routes' && (
          <div className="card overflow-hidden">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">Popular Routes</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Route</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden sm:table-cell">Searches</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Avg Time</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topRoutes.map((route) => (
                      <tr key={route.id} className="border-b last:border-0 hover:bg-muted/50">
                        <td className="py-3 px-4">
                          <div className="font-medium">{route.from} → {route.to}</div>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground hidden sm:table-cell">{route.searches.toLocaleString()}</td>
                        <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">{route.avgTime}</td>
                        <td className="py-3 px-4">
                          <button className="btn btn-outline btn-sm">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Subscriptions Tab */}
        {activeTab === 'subscriptions' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card p-4">
                <div className="text-sm text-muted-foreground mb-1">Active Subscriptions</div>
                <div className="text-2xl font-bold">2,450</div>
              </div>
              <div className="card p-4">
                <div className="text-sm text-muted-foreground mb-1">MRR</div>
                <div className="text-2xl font-bold">৳3,24,500</div>
              </div>
              <div className="card p-4">
                <div className="text-sm text-muted-foreground mb-1">Churn Rate</div>
                <div className="text-2xl font-bold">2.1%</div>
              </div>
              <div className="card p-4">
                <div className="text-sm text-muted-foreground mb-1">LTV</div>
                <div className="text-2xl font-bold">৳4,200</div>
              </div>
            </div>

            <div className="card overflow-hidden">
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Subscription Breakdown</h3>
                <div className="space-y-4">
                  {[
                    { plan: 'Free', count: 8500, percent: 68 },
                    { plan: 'Basic', count: 2100, percent: 17 },
                    { plan: 'Pro', count: 800, percent: 6 },
                    { plan: 'Family', count: 350, percent: 3 },
                    { plan: 'Student', count: 700, percent: 6 },
                  ].map((item) => (
                    <div key={item.plan}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{item.plan}</span>
                        <span className="text-muted-foreground">{item.count.toLocaleString()} ({item.percent}%)</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
