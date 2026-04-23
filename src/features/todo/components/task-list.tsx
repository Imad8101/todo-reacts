import type { Task } from '../types'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Trash2, AlertCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

const priorityColors = {
  low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  high: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  urgent: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

export function TaskList ({ tasks, onToggle, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-lg border-muted">
        <AlertCircle className="h-10 w-10 text-muted-foreground/50 mb-4" />
        <h3 className="text-lg font-medium text-muted-foreground">No tasks found</h3>
        <p className="text-sm text-muted-foreground/70">Start by adding a new task above.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <Card
          key={task.id}
          className={cn(
            'transition-all duration-200 hover:shadow-md border-l-4',
            task.status === 'completed' ? 'opacity-60 grayscale-[0.5] border-l-muted' : 
            task.priority === 'urgent' ? 'border-l-red-500' :
            task.priority === 'high' ? 'border-l-orange-500' :
            task.priority === 'medium' ? 'border-l-yellow-500' : 'border-l-blue-500'
          )}
        >
          <CardContent className="p-4 flex items-center gap-4">
            <Checkbox
              checked={task.status === 'completed'}
              onCheckedChange={() => onToggle(task.id)}
              aria-label={`Toggle task ${task.title}`}
              className="h-5 w-5 rounded-full"
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className={cn(
                  'font-medium text-base truncate',
                  task.status === 'completed' && 'line-through text-muted-foreground'
                )}>
                  {task.title}
                </h4>
                <Badge variant="secondary" className={cn('text-[10px] uppercase font-bold px-1.5 py-0', priorityColors[task.priority])}>
                  {task.priority}
                </Badge>
              </div>
              
              {task.description && (
                <p className="text-sm text-muted-foreground line-clamp-1 mb-2">
                  {task.description}
                </p>
              )}
              
              <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{format(new Date(task.createdAt), 'MMM d, h:mm a')}</span>
                </div>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => onDelete(task.id)}
              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
              aria-label={`Delete task ${task.title}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
