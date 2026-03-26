import { useState, useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isToday, isFuture } from 'date-fns'
import { useTasks } from '../hooks/useTasks'

const CalendarView = ({ onDayClick }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const { tasks, dailyLogs, getCompletionPercentForDate } = useTasks()
  
  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)
  
  const days = useMemo(() => {
    return eachDayOfInterval({ start: calendarStart, end: calendarEnd })
  }, [calendarStart, calendarEnd])
  
  const weeks = useMemo(() => {
    const result = []
    for (let i = 0; i < days.length; i += 7) {
      result.push(days.slice(i, i + 7))
    }
    return result
  }, [days])
  
  const getDayTint = (date) => {
    if (isFuture(date)) return null
    const percent = getCompletionPercentForDate(format(date, 'yyyy-MM-dd'))
    if (percent === 100) return 'rgba(var(--accent-rgb), 0.12)'
    if (percent > 0) return 'rgba(var(--warning), 0.05)'
    if (percent === 0) return 'rgba(var(--danger), 0.05)'
    return null
  }
  
  const prevMonth = () => {
    setCurrentDate(prev => {
      const d = new Date(prev)
      d.setMonth(d.getMonth() - 1)
      return d
    })
  }
  
  const nextMonth = () => {
    setCurrentDate(prev => {
      const d = new Date(prev)
      d.setMonth(d.getMonth() + 1)
      return d
    })
  }
  
  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button onClick={prevMonth} className="p-2 hover:bg-surface-elevated rounded-lg">
          <ChevronLeft size={20} />
        </button>
        <h2 className="font-display text-base font-bold">
          {format(currentDate, 'MMMM yyyy')}
        </h2>
        <button onClick={nextMonth} className="p-2 hover:bg-surface-elevated rounded-lg">
          <ChevronRight size={20} />
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-body text-[10px] text-text-muted py-2">
            {day}
          </div>
        ))}
        
        {weeks.map((week, weekIdx) => (
          week.map((day, dayIdx) => {
            const dateStr = format(day, 'yyyy-MM-dd')
            const dayTasks = tasks.filter(t => t.date === dateStr)
            const percent = getCompletionPercentForDate(dateStr)
            const tint = getDayTint(day)
            
            const dayBg = isSameMonth(day, currentDate) 
              ? (tint ? `linear-gradient(135deg, #111111 0%, #181818 100%), ${tint}` : 'linear-gradient(135deg, #111111 0%, #181818 100%)')
              : 'transparent'
            const dayBorder = isToday(day) 
              ? '1px solid var(--accent)' 
              : (isSameMonth(day, currentDate) ? '1px solid var(--border)' : '1px solid transparent')
            const dayOpacity = isSameMonth(day, currentDate) ? 1 : 0.3
            
            return (
              <button
                key={dayIdx}
                onClick={() => onDayClick(day)}
                className="relative aspect-square p-1 rounded-lg transition-all hover:border-[var(--accent)]"
                style={{
                  background: dayBg,
                  border: dayBorder,
                  opacity: dayOpacity
                }}
              >
                {isToday(day) && (
                  <div 
                    className="absolute inset-0 rounded-lg"
                    style={{ boxShadow: '0 0 0 1px var(--accent), 0 0 18px var(--accent-glow)' }}
                  />
                )}
                <span className={`font-display text-sm ${isToday(day) ? 'text-[var(--accent)]' : 'text-text-primary'}`}>
                  {format(day, 'd')}
                </span>
                {dayTasks.length > 0 && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent)]" />
                )}
              </button>
            )
          })
        ))}
      </div>
    </div>
  )
}

export default CalendarView