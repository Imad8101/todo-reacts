import '@/index.css'
import '@/index.css'
import { useTodoStore } from '@/features/todo/store/todo.store'
import { TaskForm } from '@/features/todo/components/task-form'
import { TaskList } from '@/features/todo/components/task-list'
import { Layout, CheckSquare, Settings, User } from 'lucide-react'

export function App () {
  const { todos, addTodo, toggleComplete, deleteTodo } = useTodoStore()

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-100 via-neutral-50 to-neutral-100 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 flex flex-col font-sans antialiased text-neutral-900 dark:text-neutral-100">
      {/* Top Navigation Bar */}
      <nav className="border-b bg-white/50 dark:bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
                <CheckSquare className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">FocusFlow</span>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon-sm">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon-sm">
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center py-12 px-4">
        <div className="w-full max-w-2xl space-y-12">
          <header className="space-y-4 text-center">
            <h1 className="text-4xl font-extrabold tracking-tighter lg:text-6xl text-foreground">
              Strategic Task Management
            </h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
              Optimize your professional workflow with our state-of-the-art 
              productivity suite. Built for high-performance teams.
            </p>
          </header>

          <div className="grid gap-10">
            <section className="animate-in fade-in slide-in-from-bottom-5 duration-700">
              <TaskForm onSubmit={(data) => addTodo(data)} />
            </section>
            
            <section className="space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-2xl font-bold tracking-tight">Your Pipeline</h2>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs font-semibold">
                    {todos.length} Tasks
                  </Badge>
                </div>
              </div>
              <TaskList 
                tasks={todos} 
                onToggle={toggleComplete} 
                onDelete={deleteTodo} 
              />
            </section>
          </div>
        </div>
      </main>

      <footer className="py-12 border-t bg-neutral-100/30 dark:bg-neutral-900/30">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex justify-center items-center gap-2 opacity-60">
            <CheckSquare className="h-4 w-4" />
            <span className="text-sm font-semibold uppercase tracking-widest">FocusFlow Enterprise</span>
          </div>
          <p className="text-xs text-muted-foreground/60">
            &copy; {new Date().getFullYear()} FocusFlow Inc. Engineered for excellence.
            <br />
            Powered by modern React patterns and Shadcn UI.
          </p>
        </div>
      </footer>
    </div>
  )
}

// Add local Button and Badge imports since they are used
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default App
