import { useState, useMemo } from 'react'
import { format, startOfWeek, addDays, isToday } from 'date-fns'
import DayCell from '../components/DayCell'
import TaskCard from '../components/TaskCard'
import { useStore } from '../store/useStore'
import { useTasks } from '../hooks/useTasks'
import AddTaskPanel from '../components/AddTaskPanel'
import DayDrawer from '../components/DayDrawer'

const Home = () => {
  const { currentView, setCurrentView } = useStore()
  const { tasks, toggleCompletion, getTasksForDate, getCompletionPercentForDate, dailyLogs } = useTasks()
  const [addPanelOpen, setAddPanelOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 })
  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  }, [weekStart])
  
  const handleDayClick = (date) => {
    setSelectedDate(date)
    setDrawerOpen(true)
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-xl font-bold">
          Week {Math.ceil((new Date().getDate() + 7) / 7)} · {format(new Date(), 'MMMM yyyy')}
        </h1>
        <p className="font-body text-sm text-text-secondary mt-1">
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </div>
      
      <div className="grid grid-cols-7 gap-2 mb-8">
        {weekDays.map((day, idx) => (
          <DayCell
            key={idx}
            date={day}
            completionPercent={getCompletionPercentForDate(format(day, 'yyyy-MM-dd'))}
            taskCount={getTasksForDate(format(day, 'yyyy-MM-dd')).length}
            onClick={() => handleDayClick(day)}
          />
        ))}
      </div>
      
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-bold">This Week's Tasks</h2>
          <button 
            onClick={() => setAddPanelOpen(true)}
            className="text-[var(--accent)] hover:text-[var(--accent)] font-body text-sm"
          >
            + Add
          </button>
        </div>
        
        {weekDays.every(day => getTasksForDate(format(day, 'yyyy-MM-dd')).length === 0) && (
          <div className="text-center py-12">
            <p className="font-body text-text-secondary text-sm">No tasks yet</p>
            <p className="font-body text-text-muted text-xs mt-1">Add a task to get started</p>
          </div>
        )}
        
        {weekDays.map((day, dayIdx) => {
          const dateStr = format(day, 'yyyy-MM-dd')
          const dayTasks = getTasksForDate(dateStr)
          const log = dailyLogs[dateStr] || {}
          const completion = log.taskCompletion || {}
          
          if (dayTasks.length === 0) return null
          
          return (
            <div key={dayIdx} className="mb-6">
              <div className="sticky top-0 bg-bg py-2 z-10">
                <h3 className="font-body text-xs tracking-[0.12em] text-text-muted uppercase">
                  {format(day, 'EEEE, MMM d')}
                </h3>
              </div>
              <div className="space-y-2">
                {dayTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    completed={completion[task.id] || false}
                    onToggle={() => toggleCompletion(task.id, dateStr)}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
      
      <AddTaskPanel isOpen={addPanelOpen} onClose={() => setAddPanelOpen(false)} />
      <DayDrawer 
        date={selectedDate} 
        isOpen={drawerOpen} 
        onClose={() => setDrawerOpen(false)}
        onAdd={() => setAddPanelOpen(true)}
      />
      
      {currentView === 'add' && (
        <AddTaskPanel isOpen={true} onClose={() => setCurrentView('home')} />
      )}
    </div>
  )
}

export default Home