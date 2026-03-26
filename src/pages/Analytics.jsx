import { useMemo } from 'react'
import { format, subDays, startOfDay, eachDayOfInterval, isSameDay, differenceInDays } from 'date-fns'
import AnalyticsGraph from '../components/AnalyticsGraph'
import StatCard from '../components/StatCard'
import Leaderboard from '../components/Leaderboard'
import { useTasks } from '../hooks/useTasks'

const Analytics = () => {
  const { tasks, dailyLogs } = useTasks()
  
  const stats = useMemo(() => {
    const today = startOfDay(new Date())
    
    let currentStreak = 0
    let bestStreak = 0
    let tempStreak = 0
    
    const dates = eachDayOfInterval({
      start: subDays(today, 90),
      end: today
    })
    
    let totalCompletion = 0
    let totalDaysWithTasks = 0
    let totalTasksDone = 0
    
    for (let i = dates.length - 1; i >= 0; i--) {
      const date = dates[i]
      const dateStr = format(date, 'yyyy-MM-dd')
      const dayTasks = tasks.filter(t => t.date === dateStr)
      const log = dailyLogs[dateStr] || {}
      const completion = log.taskCompletion || {}
      const completedCount = dayTasks.filter(t => completion[t.id]).length
      
      if (dayTasks.length > 0) {
        const percent = Math.round((completedCount / dayTasks.length) * 100)
        totalCompletion += percent
        totalDaysWithTasks++
        totalTasksDone += completedCount
        
        if (percent > 0) {
          tempStreak++
          if (i === dates.length - 1 || isSameDay(date, subDays(today, 0))) {
            currentStreak = tempStreak
          }
        } else {
          bestStreak = Math.max(bestStreak, tempStreak)
          tempStreak = 0
        }
      }
    }
    
    bestStreak = Math.max(bestStreak, tempStreak)
    
    const avgCompletion = totalDaysWithTasks > 0 ? Math.round(totalCompletion / totalDaysWithTasks) : 0
    
    return {
      currentStreak,
      bestStreak,
      avgCompletion,
      totalTasksDone
    }
  }, [tasks, dailyLogs])
  
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-display text-2xl font-bold mb-6">Analytics</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard icon="🔥" value={stats.currentStreak} label="Current Streak" />
        <StatCard icon="🏆" value={stats.bestStreak} label="Best Streak" />
        <StatCard icon="📊" value={`${stats.avgCompletion}%`} label="Avg Completion" />
        <StatCard icon="✅" value={stats.totalTasksDone} label="Total Tasks Done" />
      </div>
      
      <div className="bg-surface border border-border rounded-lg p-4 mb-8">
        <h2 className="font-display text-base font-bold mb-4">This Week</h2>
        <AnalyticsGraph />
      </div>
      
      <div className="bg-surface border border-border rounded-lg p-4">
        <h2 className="font-display text-base font-bold mb-4">Personal Leaderboard</h2>
        <Leaderboard tasks={tasks} dailyLogs={dailyLogs} />
      </div>
    </div>
  )
}

export default Analytics