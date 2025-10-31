import { useState, useEffect } from 'react';
import { insightService, InsightData } from '../services/insightService';
import { TrendingUp, CheckCircle, Clock, AlertCircle, Target } from 'lucide-react';

interface InsightsPanelProps {
  refreshTrigger: number;
}

export default function InsightsPanel({ refreshTrigger }: InsightsPanelProps) {
  const [insights, setInsights] = useState<InsightData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadInsights();
  }, [refreshTrigger]);

  const loadInsights = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await insightService.getInsights();
      setInsights(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load insights');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-600">Loading insights...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  if (!insights) {
    return null;
  }

  const StatCard = ({ icon: Icon, label, value, color }: { icon: any, label: string, value: number, color: string }) => (
    <div className={`${color} rounded-lg p-4`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-80">{label}</p>
          <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
        <Icon size={32} className="opacity-80" />
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp size={24} className="text-blue-600" />
        <h2 className="text-xl font-semibold">Smart Insights</h2>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
        <p className="text-gray-800 leading-relaxed">{insights.summary}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={Target}
          label="Total Tasks"
          value={insights.totalTasks}
          color="bg-gray-100 text-gray-800"
        />
        <StatCard
          icon={AlertCircle}
          label="Open"
          value={insights.openTasks}
          color="bg-orange-100 text-orange-800"
        />
        <StatCard
          icon={Clock}
          label="In Progress"
          value={insights.inProgressTasks}
          color="bg-blue-100 text-blue-800"
        />
        <StatCard
          icon={CheckCircle}
          label="Done"
          value={insights.doneTasks}
          color="bg-green-100 text-green-800"
        />
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Priority Distribution</h3>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">High Priority</span>
              <span className="text-sm font-medium text-red-600">{insights.priorityDistribution.High}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-600 h-2 rounded-full"
                style={{ width: `${insights.totalTasks ? (insights.priorityDistribution.High / insights.totalTasks) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">Medium Priority</span>
              <span className="text-sm font-medium text-yellow-600">{insights.priorityDistribution.Medium}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-yellow-600 h-2 rounded-full"
                style={{ width: `${insights.totalTasks ? (insights.priorityDistribution.Medium / insights.totalTasks) * 100 : 0}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-600">Low Priority</span>
              <span className="text-sm font-medium text-green-600">{insights.priorityDistribution.Low}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full"
                style={{ width: `${insights.totalTasks ? (insights.priorityDistribution.Low / insights.totalTasks) * 100 : 0}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {(insights.dueSoonCount > 0 || insights.overdueCount > 0) && (
        <div className="border-t border-gray-200 pt-6 mt-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Upcoming Deadlines</h3>
          <div className="space-y-2">
            {insights.overdueCount > 0 && (
              <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded">
                <span className="text-sm text-red-800">Overdue Tasks</span>
                <span className="text-sm font-bold text-red-800">{insights.overdueCount}</span>
              </div>
            )}
            {insights.dueSoonCount > 0 && (
              <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded">
                <span className="text-sm text-yellow-800">Due in Next 3 Days</span>
                <span className="text-sm font-bold text-yellow-800">{insights.dueSoonCount}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
