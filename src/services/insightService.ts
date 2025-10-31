import { supabase, Task } from '../lib/supabase';

export interface InsightData {
  totalTasks: number;
  openTasks: number;
  inProgressTasks: number;
  doneTasks: number;
  priorityDistribution: {
    Low: number;
    Medium: number;
    High: number;
  };
  dueSoonCount: number;
  overdueCount: number;
  summary: string;
}

export const insightService = {
  async getInsights(): Promise<InsightData> {
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('*');

    if (error) throw error;

    const allTasks = tasks || [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const threeDaysFromNow = new Date(today);
    threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

    const totalTasks = allTasks.length;
    const openTasks = allTasks.filter(t => t.status === 'Open').length;
    const inProgressTasks = allTasks.filter(t => t.status === 'In Progress').length;
    const doneTasks = allTasks.filter(t => t.status === 'Done').length;

    const priorityDistribution = {
      Low: allTasks.filter(t => t.priority === 'Low').length,
      Medium: allTasks.filter(t => t.priority === 'Medium').length,
      High: allTasks.filter(t => t.priority === 'High').length,
    };

    const dueSoonCount = allTasks.filter(t => {
      const dueDate = new Date(t.due_date);
      return dueDate >= today && dueDate <= threeDaysFromNow && t.status !== 'Done'
    }).length;

    const overdueCount = allTasks.filter(t => {
      const dueDate = new Date(t.due_date)
      return dueDate < today && t.status !== 'Done';
    }).length;

    const summary = this.generateSummary({
      totalTasks,
      openTasks,
      inProgressTasks,
      doneTasks,
      priorityDistribution,
      dueSoonCount,
      overdueCount,
    })

    return {
      totalTasks,
      openTasks,
      inProgressTasks,
      doneTasks,
      priorityDistribution,
      dueSoonCount,
      overdueCount,
      summary,
    }
  },

  generateSummary(data: Omit<InsightData, 'summary'>): string {
    const { totalTasks, openTasks, inProgressTasks, priorityDistribution, dueSoonCount, overdueCount } = data;

    if (totalTasks === 0) {
      return "You have no tasks yet. Start by creating your first task!";
    }

    const activeTasks = openTasks + inProgressTasks;
    const highPriorityTasks = priorityDistribution.High;
    const totalActiveTasks = activeTasks;

    let summary = `You have ${totalTasks} total task${totalTasks !== 1 ? 's' : ''}.`;

    if (activeTasks > 0) {
      summary += ` ${activeTasks} ${activeTasks === 1 ? 'is' : 'are'} still active (${openTasks} open, ${inProgressTasks} in progress).`;
    }

    if (overdueCount > 0) {
      summary += ` ${overdueCount} task${overdueCount !== 1 ? 's are' : ' is'} overdue!`;
    } else if (dueSoonCount > 0) {
      summary += ` ${dueSoonCount} task${dueSoonCount !== 1 ? 's are' : ' is'} due within the next 3 days.`;
    }

    if (highPriorityTasks > 0 && totalActiveTasks > 0) {
      const highPriorityPercentage = Math.round((highPriorityTasks / totalActiveTasks) * 100);
      if (highPriorityPercentage > 50) {
        summary += ` Most of your workload (${highPriorityPercentage}%) is High priority.`;
      } else if (highPriorityTasks > 0) {
        summary += ` You have ${highPriorityTasks} High priority task${highPriorityTasks !== 1 ? 's' : ''}.`;
      }
    }

    if (activeTasks === 0 && totalTasks > 0) {
      summary += " Great job! All tasks are completed."
    }

    return summary
  },
}
