import { useState, useEffect, useMemo } from 'react'
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, isSameWeek, isSameMonth, isWithinInterval } from 'date-fns'

const Leaderboard = ({ tasks, dailyLogs }) => {
  const [activeTab, setActiveTab] = useState('week')
  const [entries, setEntries] = useState([])
  
  const weeklyEntries = useMemo(() => {
    const weeks = []
    const today = new Date()
    
    for (let i = 0; i < 12; i++) {
      const d = new Date(today)
      d.setDate(d.getDate() - i * 7)
      const weekStart = startOfWeek(d, { weekStartsOn: 1 })
      const weekEnd = endOfWeek(d, { weekStartsOn: 1 })
      
      let totalTasks = 0
      let completedTasks = 0
      
      for (let j = 0; j < 7; j++) {
        const currentDate = new Date(weekStart)
        currentDate.setDate(currentDate.getDate() + j)
        const dateStr = format(currentDate, 'yyyy-MM-dd')
        
        const dayTasks = tasks.filter(t => t.date === dateStr)
        const log = dailyLogs[dateStr] || {}
        const completion = log.taskCompletion || {}
        
        totalTasks += dayTasks.length
        completedTasks += dayTasks.filter(t => completion[t.id]).length
      }
      
      if (totalTasks > 0) {
        const percent = Math.round((completedTasks / totalTasks) * 100)
        weeks.push({
          id: `week-${format(weekStart, 'yyyy-MM-dd')}`,
          periodType: 'week',
          periodLabel: `Week ${Math.ceil((weekStart.getDate() + 7) / 7)} · ${format(weekStart, 'MMM yyyy')}`,
          startDate: format(weekStart, 'yyyy-MM-dd'),
          endDate: format(weekEnd, 'yyyy-MM-dd'),
          completionPercent: percent,
          totalTasks,
          completedTasks,
          isCurrent: isWithinInterval(today, { start: weekStart, end: weekEnd })
        })
      }
    }
    
    return weeks.sort((a, b) => b.completionPercent - a.completionPercent)
  }, [tasks, dailyLogs])
  
  const monthlyEntries = useMemo(() => {
    const months = []
    const today = new Date()
    
    for (let i = 0; i < 12; i++) {
      const d = new Date(today)
      d.setMonth(d.getMonth() - i)
      const monthStart = startOfMonth(d)
      const monthEnd = endOfMonth(d)
      
      let totalTasks = 0
      let completedTasks = 0
      
      const daysInMonth = []
      for (let j = 0; j < 31; j++) {
        const currentDate = new Date(monthStart)
        currentDate.setDate(currentDate.getDate() + j)
        if (currentDate > monthEnd) break
        
        const dateStr = format(currentDate, 'yyyy-MM-dd')
        const dayTasks = tasks.filter(t => t.date === dateStr)
        const log = dailyLogs[dateStr] || {}
        const completion = log.taskCompletion || {}
        
        totalTasks += dayTasks.length
        completedTasks += dayTasks.filter(t => completion[t.id]).length
      }
      
      if (totalTasks > 0) {
        const percent = Math.round((completedTasks / totalTasks) * 100)
        months.push({
          id: `month-${format(monthStart, 'yyyy-MM')}`,
          periodType: 'month',
          periodLabel: format(monthStart, 'MMMM yyyy'),
          startDate: format(monthStart, 'yyyy-MM-dd'),
          endDate: format(monthEnd, 'yyyy-MM-dd'),
          completionPercent: percent,
          totalTasks,
          completedTasks,
          isCurrent: isWithinInterval(today, { start: monthStart, end: monthEnd })
        })
      }
    }
    
    return months.sort((a, b) => b.completionPercent - a.completionPercent)
  }, [tasks, dailyLogs])
  
  const currentEntries = activeTab === 'week' ? weeklyEntries : monthlyEntries
  const currentPeriod = currentEntries.find(e => e.isCurrent)
  const historicalEntries = currentEntries.filter(e => !e.isCurrent)
  
  const isPersonalBest = currentPeriod && currentPeriod.completionPercent > (historicalEntries[0]?.completionPercent || 0)
  
  const getRankColor = (rank) => {
    if (rank === 1) return 'var(--accent)'
    if (rank === 2) return '#C0C0C0'
    if (rank === 3) return '#CD853F'
    return 'var(--text-muted)'
  }
  
  const getCompletionColor = (percent) => {
    if (percent >= 80) return 'var(--accent)'
    if (percent >= 50) return 'var(--warning)'
    return 'var(--danger)'
  }
  
  return (
    <div className="mt-8">
      <div className="flex gap-4 mb-4 border-b border-border-subtle pb-2">
        <button
          onClick={() => setActiveTab('week')}
          className={`font-body text-sm pb-2 transition-all relative ${
            activeTab === 'week' ? 'text-text-primary' : 'text-text-muted'
          }`}
          style={{
            borderBottom: activeTab === 'week' ? '2px solid var(--accent)' : 'none'
          }}
        >
          Weekly
        </button>
        <button
          onClick={() => setActiveTab('month')}
          className={`font-body text-sm pb-2 transition-all relative ${
            activeTab === 'month' ? 'text-text-primary' : 'text-text-muted'
          }`}
          style={{
            borderBottom: activeTab === 'month' ? '2px solid var(--accent)' : 'none'
          }}
        >
          Monthly
        </button>
      </div>
      
      {isPersonalBest && (
        <div 
          className="mb-4 p-4 rounded-[10px] border personal-best-glow"
          style={{
            background: 'linear-gradient(135deg, rgba(var(--accent-rgb), 0.1) 0%, rgba(var(--accent-rgb), 0.04) 100%)',
            borderColor: 'rgba(var(--accent-rgb), 0.25)'
          }}
        >
          <p className="font-display text-sm font-bold" style={{ color: 'var(--accent)' }}>
            🏆 Personal Best — You're having your best {activeTab} ever.
          </p>
        </div>
      )}
      
      {currentEntries.length < 2 ? (
        <div className="text-center py-8">
          <Trophy size={32} className="text-text-muted mx-auto mb-3" />
          <p className="font-body text-sm text-text-secondary">
            Complete your first {activeTab} to start building your leaderboard.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {currentPeriod && (
            <div 
              className="p-3 rounded-lg bg-surface border border-border animate-row"
              style={{ animationDelay: '0ms' }}
            >
              <div className="flex items-center gap-3">
                <span className="font-body text-[9px] tracking-[0.15em] px-2 py-0.5 rounded" style={{ background: 'var(--accent)', color: '#090909' }}>NOW</span>
                <span className="font-body text-sm text-text-primary">{currentPeriod.periodLabel}</span>
                <span className="font-display text-base font-bold ml-auto" style={{ color: getCompletionColor(currentPeriod.completionPercent) }}>
                  {currentPeriod.completionPercent}%
                </span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="font-body text-xs text-text-muted">Projected rank: </span>
                <span className="font-body text-xs text-text-secondary">
                  {currentEntries.findIndex(e => e.completionPercent <= currentPeriod.completionPercent) + 1}
                </span>
              </div>
            </div>
          )}
          
          <div className="h-px bg-border-subtle my-3" />
          
          {historicalEntries.map((entry, idx) => (
            <div 
              key={entry.id}
              className="p-3 rounded-lg bg-surface border border-border hover:bg-surface-elevated transition-all animate-row"
              style={{ animationDelay: `${(idx + 1) * 40}ms` }}
            >
              <div className="flex items-center gap-3">
                <span 
                  className="font-display text-xl font-extrabold"
                  style={{ color: getRankColor(idx + 1) }}
                >
                  #{idx + 1}
                </span>
                <div className="flex-1">
                  <p className="font-body text-sm text-text-primary">{entry.periodLabel}</p>
                  <div 
                    className="h-[2px] rounded-full mt-1"
                    style={{ 
                      width: `${entry.completionPercent}%`,
                      background: getCompletionColor(entry.completionPercent)
                    }} 
                  />
                </div>
                <div className="text-right">
                  <span className="font-display text-base font-bold" style={{ color: getCompletionColor(entry.completionPercent) }}>
                    {entry.completionPercent}%
                  </span>
                  <div className="flex gap-2 mt-1">
                    <span className="font-body text-[10px] text-text-muted">{entry.totalTasks} tasks</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Leaderboard