import { render, screen, fireEvent } from '@testing-library/react'
import { TaskForm } from './task-form'
import { describe, it, expect, vi } from 'vitest'

describe('TaskForm', () => {
  it('should render form fields correctly', () => {
    render(<TaskForm onSubmit={vi.fn()} />)
    
    expect(screen.getByPlaceholderText(/task title/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/description/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add task/i })).toBeInTheDocument()
  })

  it('should call onSubmit with valid data', async () => {
    const handleSubmit = vi.fn()
    render(<TaskForm onSubmit={handleSubmit} />)
    
    fireEvent.change(screen.getByPlaceholderText(/task title/i), {
      target: { value: 'New Test Task' },
    })
    fireEvent.change(screen.getByPlaceholderText(/description/i), {
      target: { value: 'Test Description' },
    })
    
    fireEvent.click(screen.getByRole('button', { name: /add task/i }))
    
    await vi.waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(expect.objectContaining({
        title: 'New Test Task',
        description: 'Test Description',
      }))
    })
  })
})
