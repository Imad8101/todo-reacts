import { describe, it, expect, beforeEach } from 'vitest'
import { useTodoStore } from './todo.store'
import type { Task } from '../types'

describe('Todo Store - Task Creation', () => {
  beforeEach(() => {
    // Reset store before each test
    const { todos } = useTodoStore.getState()
    todos.forEach((todo: Task) => useTodoStore.getState().deleteTodo(todo.id))
  })

  it('should add a new task with correct properties', () => {
    const newTask = {
      title: 'Enterprise Todo Task',
      description: 'A professional task description',
      priority: 'high' as const,
      status: 'todo' as const,
    }

    useTodoStore.getState().addTodo(newTask)

    const todos = useTodoStore.getState().todos
    expect(todos).toHaveLength(1)
    expect(todos[0]).toMatchObject(newTask)
    expect(todos[0].id).toBeDefined()
    expect(todos[0].createdAt).toBeInstanceOf(Date)
    expect(todos[0].updatedAt).toBeInstanceOf(Date)
  })
})
