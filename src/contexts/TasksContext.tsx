import React, {createContext, useContext, useState, ReactNode} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Task} from '../types';

interface TasksContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskComplete: (id: string) => Promise<void>;
  loading: boolean;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

const STORAGE_KEY = '@tasks';

export const TasksProvider: React.FC<{children: ReactNode}> = ({children}) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  // TODO: Implement loadTasks function to load from AsyncStorage on mount
  // TODO: Implement saveTasks function to persist to AsyncStorage

  // TODO: Implement addTask - should generate an id and createdAt timestamp
  const addTask = async (task: Omit<Task, 'id' | 'createdAt'>) => {
    // Implementation needed
  };

  // TODO: Implement updateTask
  const updateTask = async (id: string, updates: Partial<Task>) => {
    // Implementation needed
  };

  // TODO: Implement deleteTask
  const deleteTask = async (id: string) => {
    // Implementation needed
  };

  // TODO: Implement toggleTaskComplete
  const toggleTaskComplete = async (id: string) => {
    // Implementation needed
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskComplete,
        loading,
      }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};

