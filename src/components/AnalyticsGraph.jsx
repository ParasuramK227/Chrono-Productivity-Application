import { useState, useMemo } from 'react'
import { ComposedChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import { format, subDays, startOfDay, isSameDay } from 'date-fns'
import { useTasks } from '../hooks/useTasks'

const AnalyticsGraph = () => {
  const { tasks, dailyLogs } = useTasks()
  const [timeRange, setTimeRange] = useState(30)
  
  const data = useMemo(() => {
    const result = []
    const today = startOfDay(new Date())
    let prevCompletion = 50
    
    for (let i = timeRange - 1; i >= 0; i--) {
      const date = subDays(today, i)
      const dateStr = format(date, 'yyyy-MM-dd')
      
      const dayTasks = tasks.filter(t => t.date === dateStr)
      const log = dailyLogs[dateStr] || {}
      const completion = log.taskCompletion || {}
      const completedCount = dayTasks.filter(t => completion[t.id]).length
      const percent = dayTasks.length > 0 ? Math.round((completedCount / dayTasks.length) * 100) : 0
      
      const isToday = isSameDay(date, today)
      
      let color = 'var(--text-secondary)'
      if (percent > prevCompletion) {
        color = 'var(--accent)'
      } else if (percent < prevCompletion) {
        color = 'var(--danger)'
      } else if (percent === 100) {
        color = 'var(--accent)'
      }
      
      result.push({
        date: dateStr,
        label: format(date, 'MMM d'),
        completion: percent,
        color,
        isToday,
        fullDate: date
      })
      
      if (dayTasks.length > 0) {
        prevCompletion = percent
      }
    }
    
    return result
  }, [tasks, dailyLogs, timeRange])
  
  return (
    <div>
      <div className="flex gap-2 mb-4 justify-end">
        {[
          { label: '7D', value: 7 },
          { label: '30D', value: 30 },
          { label: '90D', value: 90 }
        ].map(opt => (
          <button
            key={opt.value}
            onClick={() => setTimeRange(opt.value)}
            className={`px-3 py-1.5 rounded-lg font-body text-xs transition-all ${
              timeRange === opt.value 
                ? 'border-2 border-[var(--accent)] text-[var(--accent)] font-semibold' 
                : 'bg-surface-elevated text-text-secondary border border-transparent hover:border-[var(--accent)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} barCategoryGap="20%">
            <XAxis 
              dataKey="label" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'DM Sans' }}
              interval={Math.floor(timeRange / 7)}
            />
            <YAxis 
              hide 
              domain={[0, 100]} 
            />
            <Tooltip
              contentStyle={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontFamily: 'DM Sans'
              }}
              labelStyle={{ color: 'var(--text-primary)' }}
            />
            <Bar dataKey="completion" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  style={{
                    filter: entry.completion === 100 
                      ? `drop-shadow(0 0 12px rgba(var(--accent-rgb), 0.5))` 
                      : 'none'
                  }}
                />
              ))}
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default AnalyticsGraph