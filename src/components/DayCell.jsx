import { format, isToday, isFuture, isPast } from 'date-fns'

const DayCell = ({ date, completionPercent = 0, taskCount = 0, onClick, size = 'md' }) => {
  const dayName = format(date, 'EEE').toUpperCase()
  const dayNumber = format(date, 'd')
  
  const sizes = {
    sm: { svg: 32, text: 'text-sm', padding: 'p-1', gap: 0 },
    md: { svg: 40, text: 'text-lg', padding: 'p-1.5', gap: 0.5 },
    lg: { svg: 48, text: 'text-xl', padding: 'p-2', gap: 1 }
  }
  const s = sizes[size] || sizes.md
  const radius = (s.svg / 2) - 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (completionPercent / 100) * circumference
  
  let cellClass = 'day-cell'
  if (isToday(date)) {
    cellClass += ' today'
  } else if (isFuture(date)) {
    cellClass += ' future'
  } else if (completionPercent === 100) {
    cellClass += ' completed'
  } else if (completionPercent > 0) {
    cellClass += ' partial'
  } else if (isPast(date) && completionPercent === 0) {
    cellClass += ' zero'
  }

  return (
    <button 
      className={`${cellClass} ${s.padding} flex flex-col items-center justify-between cursor-pointer transition-all hover:border-[var(--accent)] hover:bg-surface-elevated`}
      onClick={onClick}
    >
      <span className="font-body text-[8px] tracking-[0.1em] text-text-secondary">{dayName}</span>
      
      <div className="relative flex items-center justify-center">
        <svg 
          className="-rotate-90" 
          width={s.svg} 
          height={s.svg} 
          viewBox={`0 0 ${s.svg} ${s.svg}`}
        >
          <circle
            cx={s.svg / 2}
            cy={s.svg / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
          />
          <circle
            cx={s.svg / 2}
            cy={s.svg / 2}
            r={radius}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: 'stroke-dashoffset 0.3s ease' }}
          />
        </svg>
        <span 
          className={`absolute font-body font-semibold ${s.text}`}
          style={{ 
            color: isToday(date) ? 'var(--accent)' : 'var(--text-primary)'
          }}
        >
          {dayNumber}
        </span>
      </div>
      
      {taskCount > 0 && (
        <span className="font-body text-[8px] text-text-secondary bg-surface-elevated px-1.5 py-0.5 rounded-full">
          {taskCount}
        </span>
      )}
    </button>
  )
}

export default DayCell
