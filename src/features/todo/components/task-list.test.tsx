import { render, screen, fireEvent } from '@testing-library/react'
import { TaskList } from './task-list'
import { describe, it, expect, vi } from 'vitest'
import type { Task } from '../types'

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Task 1',
    status: 'todo',
    priority: 'medium',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Task 2',
    status: 'completed',
    priority: 'high',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

describe('TaskList', () => {
  it('should render all tasks', () => {
    render(<TaskList tasks={mockTasks} onToggle={vi.fn()} onDelete={vi.fn()} />)
    
    expect(screen.getByText('Task 1')).toBeInTheDocument()
    expect(screen.getByText('Task 2')).toBeInTheDocument()
  })

  it('should call onToggle when a task is clicked', () => {
    const handleToggle = vi.fn()
    render(<TaskList tasks={mockTasks} onToggle={handleToggle} onDelete={vi.fn()} />)
    
    // Checkboxes are usually used for completion
    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])
    
    expect(handleToggle).toHaveBeenCalledWith('1')
  })

  it('should call onDelete when delete button is clicked', () => {
    const handleDelete = vi.fn()
    render(<TaskList tasks={mockTasks} onToggle={vi.fn()} onDelete={handleDelete} />)
    
    const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
    fireEvent.click(deleteButtons[0])
    
    expect(handleDelete).toHaveBeenCalledWith('1')
  })
})
