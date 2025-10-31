import { supabase, Task } from '../lib/supabase';

export interface CreateTaskData {
  title: string;
  description?: string;
  priority: 'Low' | 'Medium' | 'High';
  due_date: string;
  status?: 'Open' | 'In Progress' | 'Done';
}

export interface UpdateTaskData {
  status?: 'Open' | 'In Progress' | 'Done';
  priority?: 'Low' | 'Medium' | 'High';
}

export interface TaskFilters {
  status?: string;
  priority?: string;
  sortBy?: 'due_date' | 'created_at' | 'priority';
  sortOrder?: 'asc' | 'desc';
}

export const taskService = {
  async createTask(data: CreateTaskData): Promise<Task> {
    const { data: task, error } = await supabase
      .from('tasks')
      .insert([{
        title: data.title,
        description: data.description || '',
        priority: data.priority,
        due_date: data.due_date,
        status: data.status || 'Open',
      }])
      .select()
      .single();

    if (error) throw error;
    return task;
  },

  async getTasks(filters: TaskFilters = {}): Promise<Task[]> {
    let query = supabase.from('tasks').select('*');

    if (filters.status) {
      query = query.eq('status', filters.status);
    }

    if (filters.priority) {
      query = query.eq('priority', filters.priority);
    }

    const sortBy = filters.sortBy || 'due_date';
    const sortOrder = filters.sortOrder || 'asc';
    query = query.order(sortBy, { ascending: sortOrder === 'asc' });

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  },

  async updateTask(id: string, data: UpdateTaskData): Promise<Task> {
    const updateData: Record<string, unknown> = {
      ...data,
      updated_at: new Date().toISOString(),
    };

    const { data: task, error } = await supabase
      .from('tasks')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return task;
  },

  async deleteTask(id: string): Promise<void> {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },
};
