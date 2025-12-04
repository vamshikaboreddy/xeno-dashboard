import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Send, Zap, Bell, ChevronRight, Calendar, DollarSign, Target, Activity } from 'lucide-react';
document.title = 'Xeno Dashboard | Marketing Platform';
export default function XenoDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, Vamshika</h1>
            <p className="text-sm text-gray-500 mt-1">Here's what's happening with your campaigns today</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Create Campaign
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Alert Banner - Time Sensitive Issues */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <div className="bg-amber-100 p-2 rounded-lg">
            <Activity className="w-5 h-5 text-amber-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-amber-900">Action Required</h3>
            <p className="text-sm text-amber-700 mt-1">
              2 campaigns need attention: "Weekend Sale" has low engagement (12% below target) • "Welcome Series" automation paused due to API error
            </p>
          </div>
          <button className="text-amber-700 hover:text-amber-900 font-medium text-sm whitespace-nowrap">
            View Details →
          </button>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <MetricCard
            icon={<DollarSign className="w-5 h-5" />}
            title="Revenue (Today)"
            value="$24,580"
            change="+18%"
            trend="up"
            subtext="vs. yesterday"
            color="green"
          />
          <MetricCard
            icon={<Send className="w-5 h-5" />}
            title="Active Campaigns"
            value="12"
            change="3 ending soon"
            trend="neutral"
            subtext="4 scheduled"
            color="blue"
          />
          <MetricCard
            icon={<Users className="w-5 h-5" />}
            title="Engaged Customers"
            value="8,945"
            change="+5.2%"
            trend="up"
            subtext="last 7 days"
            color="purple"
          />
          <MetricCard
            icon={<Target className="w-5 h-5" />}
            title="Avg. Conversion"
            value="3.8%"
            change="-0.4%"
            trend="down"
            subtext="vs. last week"
            color="red"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Campaign Performance */}
          <div className="lg:col-span-2 space-y-6">
            {/* Campaign Performance */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-5 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Campaign Performance</h2>
                <select className="text-sm border border-gray-300 rounded-lg px-3 py-1.5">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>This month</option>
                </select>
              </div>
              <div className="p-5">
                {campaigns.map((campaign, idx) => (
                  <CampaignRow key={idx} campaign={campaign} />
                ))}
                <button className="w-full text-center text-blue-600 hover:text-blue-700 text-sm font-medium py-3 border-t border-gray-200 mt-2">
                  View All Campaigns →
                </button>
              </div>
            </div>

            {/* Quick Insights */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-5 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">AI-Powered Insights</h2>
              </div>
              <div className="p-5 space-y-3">
                <InsightCard
                  type="opportunity"
                  text="Your 'VIP Segment' has 23% higher purchase intent. Consider launching a targeted offer."
                  action="Create Offer"
                />
                <InsightCard
                  type="warning"
                  text="WhatsApp engagement dropped 15% this week. Check message templates for opt-outs."
                  action="Review"
                />
                <InsightCard
                  type="success"
                  text="Email campaign 'Summer Collection' exceeded revenue target by 34%. Similar audiences available."
                  action="Replicate"
                />
              </div>
            </div>
          </div>

          {/* Right Sidebar - Quick Actions & Scheduled */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-5 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-4 space-y-2">
                <QuickActionButton icon={<Send />} text="Send Broadcast" />
                <QuickActionButton icon={<Users />} text="Create Segment" />
                <QuickActionButton icon={<Target />} text="Build Journey" />
                <QuickActionButton icon={<BarChart3 />} text="View Reports" />
              </div>
            </div>

            {/* Upcoming Scheduled */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-5 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Scheduled</h2>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              <div className="p-4 space-y-3">
                <ScheduledItem
                  time="Today, 3:00 PM"
                  title="Flash Sale - WhatsApp"
                  audience="12,450 customers"
                />
                <ScheduledItem
                  time="Tomorrow, 9:00 AM"
                  title="Newsletter - Email"
                  audience="28,903 subscribers"
                />
                <ScheduledItem
                  time="Dec 3, 10:00 AM"
                  title="New Arrivals - Push"
                  audience="5,234 app users"
                />
                <button className="w-full text-center text-blue-600 hover:text-blue-700 text-sm font-medium py-2 border-t border-gray-200 mt-2">
                  View Calendar
                </button>
              </div>
            </div>

            {/* Top Segments */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-5 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Top Segments</h2>
              </div>
              <div className="p-4 space-y-3">
                <SegmentItem name="High Value Customers" count="2,341" growth="+12%" />
                <SegmentItem name="At Risk" count="1,089" growth="-8%" />
                <SegmentItem name="Recent Purchasers" count="4,567" growth="+24%" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, title, value, change, trend, subtext, color }) {
  const colorClasses = {
    green: 'bg-green-50 text-green-600',
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600'
  };

  const trendColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-600'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
      <div className="flex items-center gap-2 text-sm">
        <span className={`font-medium ${trendColors[trend]}`}>{change}</span>
        <span className="text-gray-500">{subtext}</span>
      </div>
    </div>
  );
}

function CampaignRow({ campaign }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 px-2 rounded">
      <div className="flex items-center gap-3 flex-1">
        <div className={`w-2 h-2 rounded-full ${campaign.status === 'active' ? 'bg-green-500' : campaign.status === 'scheduled' ? 'bg-blue-500' : 'bg-gray-400'}`}></div>
        <div>
          <p className="font-medium text-gray-900">{campaign.name}</p>
          <p className="text-sm text-gray-500">{campaign.channel} • {campaign.audience}</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">{campaign.revenue}</p>
          <p className="text-xs text-gray-500">Revenue</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">{campaign.conversion}</p>
          <p className="text-xs text-gray-500">CVR</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

function InsightCard({ type, text, action }) {
  const typeConfig = {
    opportunity: { bg: 'bg-blue-50', border: 'border-blue-200', icon: '💡', button: 'bg-blue-600 hover:bg-blue-700' },
    warning: { bg: 'bg-amber-50', border: 'border-amber-200', icon: '⚠️', button: 'bg-amber-600 hover:bg-amber-700' },
    success: { bg: 'bg-green-50', border: 'border-green-200', icon: '✨', button: 'bg-green-600 hover:bg-green-700' }
  };

  const config = typeConfig[type];

  return (
    <div className={`${config.bg} border ${config.border} rounded-lg p-4 flex items-start gap-3`}>
      <span className="text-xl">{config.icon}</span>
      <div className="flex-1">
        <p className="text-sm text-gray-700">{text}</p>
        <button className={`mt-2 ${config.button} text-white text-xs px-3 py-1.5 rounded font-medium`}>
          {action}
        </button>
      </div>
    </div>
  );
}

function QuickActionButton({ icon, text }) {
  return (
    <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
      <div className="text-blue-600">
        {React.cloneElement(icon, { className: 'w-5 h-5' })}
      </div>
      <span className="font-medium text-gray-700">{text}</span>
    </button>
  );
}

function ScheduledItem({ time, title, audience }) {
  return (
    <div className="border-l-2 border-blue-500 pl-3">
      <p className="text-xs text-gray-500 mb-1">{time}</p>
      <p className="font-medium text-gray-900 text-sm">{title}</p>
      <p className="text-xs text-gray-600">{audience}</p>
    </div>
  );
}

function SegmentItem({ name, count, growth }) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <p className="font-medium text-gray-900 text-sm">{name}</p>
        <p className="text-xs text-gray-500">{count} customers</p>
      </div>
      <span className={`text-xs font-medium ${growth.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
        {growth}
      </span>
    </div>
  );
}

const campaigns = [
  { name: 'Weekend Sale', channel: 'WhatsApp', audience: '15.2K', revenue: '$12,450', conversion: '3.2%', status: 'active' },
  { name: 'Welcome Series', channel: 'Email', audience: '8.9K', revenue: '$8,920', conversion: '4.1%', status: 'active' },
  { name: 'Flash Sale Reminder', channel: 'SMS', audience: '22.1K', revenue: '$18,340', conversion: '2.8%', status: 'active' },
  { name: 'Product Launch', channel: 'Push + Email', audience: '12.4K', revenue: '$0', conversion: '-', status: 'scheduled' }
];