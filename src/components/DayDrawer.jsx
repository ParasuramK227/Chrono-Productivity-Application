import { useState } from 'react'
import { X } from 'lucide-react'
import { format } from 'date-fns'
import TaskCard from './TaskCard'
import AddTaskPanel from './AddTaskPanel'
import { useTasks } from '../hooks/useTasks'

const DayDrawer = ({ date, isOpen, onClose, onAdd }) => {
  const { tasks, toggleCompletion, dailyLogs } = useTasks()
  const [editTask, setEditTask] = useState(null)
  
  if (!date) return null
  
  const dateStr = format(date, 'yyyy-MM-dd')
  const dayTasks = tasks.filter(t => t.date === dateStr)
  const log = dailyLogs[dateStr] || {}
  const completion = log.taskCompletion || {}

  return (
    <>
      <div 
        className={`fixed right-0 top-0 h-full w-80 bg-surface border-l border-border transform transition-transform duration-300 z-50 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-4 h-full flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display text-lg font-bold">{format(date, 'MMMM d')}</h3>
              <p className="font-body text-xs text-text-secondary">{format(date, 'EEEE')}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-surface-elevated rounded-lg">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-3">
            {dayTasks.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-text-muted font-body text-sm">No tasks for this day</p>
                {onAdd && (
                  <button 
                    onClick={onAdd}
                    className="mt-3 text-[var(--accent)] font-body text-sm"
                  >
                    + Add Task
                  </button>
                )}
              </div>
            ) : (
              dayTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  completed={completion[task.id] || false}
                  onToggle={() => toggleCompletion(task.id, dateStr)}
                  onClick={() => setEditTask(task)}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <AddTaskPanel
        isOpen={!!editTask}
        onClose={() => setEditTask(null)}
        editTask={editTask}
      />
    </>
  )
}

export default DayDrawer