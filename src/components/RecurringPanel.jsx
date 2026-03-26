import { useState, useEffect } from 'react'
import { Repeat, Trash2, Edit2 } from 'lucide-react'
import { useTasks } from '../hooks/useTasks'
import TaskCard from './TaskCard'
import AddTaskPanel from './AddTaskPanel'

const RecurringPanel = () => {
  const { tasks, deleteTask, toggleCompletion, dailyLogs } = useTasks()
  const [activeRecurring, setActiveRecurring] = useState([])
  const [stoppedRecurring, setStoppedRecurring] = useState([])
  const [editTask, setEditTask] = useState(null)
  
  useEffect(() => {
    const recurring = tasks.filter(t => t.recurring && t.status !== 'stopped')
    const stopped = tasks.filter(t => t.recurring && t.status === 'stopped')
    setActiveRecurring(recurring)
    setStoppedRecurring(stopped)
  }, [tasks])

  const handleStop = async (taskId) => {
    await deleteTask(taskId)
  }

  const handleEdit = (task) => {
    setEditTask(task)
  }

  const dayLabels = {
    mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun'
  }
  
  const getRecurringSummary = (task) => {
    if (task.recurringIndefinite) {
      return 'Every day · Indefinite'
    }
    
    const weekdays = task.recurringWeekdays || []
    const dayNames = weekdays.map(d => dayLabels[d] || d).join(', ')
    const dayStr = weekdays.length > 0 ? dayNames : 'day'
    
    if (task.recurringDays) {
      return `Every ${dayStr} · ${task.recurringDays} days`
    }
    return `Every ${dayStr}`
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="font-display text-2xl font-bold mb-6">Recurring Tasks</h2>
      
      {activeRecurring.length === 0 && stoppedRecurring.length === 0 ? (
        <div className="text-center py-12">
          <Repeat size={48} className="text-text-muted mx-auto mb-4" />
          <p className="font-body text-text-secondary">No recurring tasks yet</p>
          <p className="font-body text-xs text-text-muted mt-2">Add recurring tasks to see them here</p>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-8">
            {activeRecurring.map(task => {
              const dateStr = task.date
              const log = dailyLogs[dateStr] || {}
              const completion = log.taskCompletion || {}
              
              return (
                <div 
                  key={task.id}
                  className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-border"
                >
                  <TaskCard
                    task={task}
                    completed={completion[task.id] || false}
                    onToggle={() => toggleCompletion(task.id, dateStr)}
                    onClick={() => handleEdit(task)}
                  />
                  <button
                    onClick={() => handleEdit(task)}
                    className="p-2 text-text-muted hover:text-[var(--accent)] rounded-lg hover:bg-surface-elevated transition-all"
                    title="Edit task"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => handleStop(task.id)}
                    className="p-2 text-text-muted hover:text-danger rounded-lg hover:bg-surface-elevated transition-all"
                    title="Delete task"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              )
            })}
          </div>
          
          {stoppedRecurring.length > 0 && (
            <div>
              <h3 className="font-body text-xs tracking-[0.15em] text-text-muted mb-3">STOPPED</h3>
              <div className="space-y-2 opacity-50">
                {stoppedRecurring.map(task => (
                  <div 
                    key={task.id}
                    className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-border-subtle"
                  >
                    <p className="font-body text-sm text-text-secondary">{task.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      <AddTaskPanel 
        isOpen={!!editTask} 
        onClose={() => setEditTask(null)}
        editTask={editTask}
      />
    </div>
  )
}

export default RecurringPanel