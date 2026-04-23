import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Task } from '../types'

interface TodoState {
  todos: Task[]
  addTodo: (todo: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateTodo: (id: string, updates: Partial<Task>) => void
  toggleComplete: (id: string) => void
  deleteTodo: (id: string) => void
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: crypto.randomUUID(),
          createdAt: new Date(),
          updatedAt: new Date(),
        }
        set((state) => ({
          todos: [newTask, ...state.todos],
        }))
      },
      updateTodo: (id, updates) => {
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
          ),
        }))
      },
      toggleComplete: (id) => {
        set((state) => ({
          todos: state.todos.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status: t.status === 'completed' ? 'todo' : 'completed',
                  updatedAt: new Date(),
                }
              : t
          ),
        }))
      },
      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((t) => t.id !== id),
        }))
      },
    }),
    { name: 'todo-storage' }
  )
)
