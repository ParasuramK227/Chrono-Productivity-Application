import { Check, Repeat } from 'lucide-react'

const TaskCard = ({ task, completed = false, onToggle, onClick }) => {
  const priorityClass = {
    low: 'priority-low',
    medium: 'priority-medium',
    high: 'priority-high'
  }[task.priority] || 'priority-low'
  
  return (
    <div className="task-card" onClick={onClick}>
      <button 
        type="button"
        className={`checkbox ${completed ? 'checked' : ''}`}
        onClick={(e) => {
          e.stopPropagation()
          onToggle?.()
        }}
      >
        {completed && <Check size={12} color="#090909" strokeWidth={3} />}
      </button>
      
      <div className="flex-1 min-w-0">
        <p className={`font-body text-sm truncate ${completed ? 'line-through text-text-muted' : ''}`}>
          {task.title}
        </p>
      </div>
      
      {task.category && (
        <span className="category-tag font-body">{task.category}</span>
      )}
      
      <div className={`priority-dot ${priorityClass}`} />
      
      {task.recurring && (
        <Repeat size={14} className="text-text-secondary" />
      )}
    </div>
  )
}

export default TaskCard