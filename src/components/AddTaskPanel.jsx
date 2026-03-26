import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { format } from 'date-fns'
import { useTasks } from '../hooks/useTasks'

const AddTaskPanel = ({ isOpen, onClose, editTask = null }) => {
  const { addTask, updateTask } = useTasks()
  
  const getInitialData = () => {
    if (editTask) {
      return {
        title: editTask.title || '',
        category: editTask.category || 'Work',
        date: editTask.date || format(new Date(), 'yyyy-MM-dd'),
        priority: editTask.priority || '',
        notes: editTask.notes || '',
        recurring: editTask.recurring || false,
        recurringDays: editTask.recurringDays || 0,
        recurringIndefinite: editTask.recurringIndefinite || false,
        recurringWeekdays: editTask.recurringWeekdays || []
      }
    }
    return {
      title: '',
      category: 'Work',
      date: format(new Date(), 'yyyy-MM-dd'),
      priority: '',
      notes: '',
      recurring: false,
      recurringDays: 0,
      recurringIndefinite: false,
      recurringWeekdays: []
    }
  }
  
  const [formData, setFormData] = useState(getInitialData)
  
  useEffect(() => {
    setFormData(getInitialData)
  }, [editTask])
  
  const categories = ['Work', 'Personal', 'Health', 'Study', 'Custom']
  const priorities = ['low', 'medium', 'high']
  const weekdays = [
    { id: 'mon', label: 'M' },
    { id: 'tue', label: 'T' },
    { id: 'wed', label: 'W' },
    { id: 'thu', label: 'T' },
    { id: 'fri', label: 'F' },
    { id: 'sat', label: 'S' },
    { id: 'sun', label: 'S' }
  ]
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title.trim()) return
    
    const taskData = {
      title: formData.title,
      category: formData.category,
      date: formData.date,
      priority: formData.priority,
      notes: formData.notes,
      recurring: formData.recurring,
      recurringDays: formData.recurringDays,
      recurringIndefinite: formData.recurringIndefinite,
      recurringWeekdays: formData.recurringWeekdays,
      completed: editTask?.completed || false
    }
    
    if (editTask?.id) {
      await updateTask(editTask.id, taskData)
    } else {
      await addTask(taskData)
    }
    
    onClose()
    setFormData({
      title: '',
      category: 'Work',
      date: format(new Date(), 'yyyy-MM-dd'),
      priority: '',
      notes: '',
      recurring: false,
      recurringDays: 0,
      recurringIndefinite: false,
      recurringWeekdays: []
    })
  }
  
  const toggleWeekday = (dayId) => {
    setFormData(prev => ({
      ...prev,
      recurringWeekdays: prev.recurringWeekdays.includes(dayId)
        ? prev.recurringWeekdays.filter(d => d !== dayId)
        : [...prev.recurringWeekdays, dayId]
    }))
  }
  
  return (
    <div className={`panel-slide-in ${isOpen ? 'open' : ''}`}>
      <div className="p-5 h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-lg font-bold">
            {editTask ? 'Edit Task' : 'Add Task'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-surface-elevated rounded-lg">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4 overflow-y-auto">
          <div>
            <label className="font-body text-xs text-text-secondary mb-2 block">Task Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="What needs to be done?"
              value={formData.title}
              onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />
          </div>
          
          <div>
            <label className="font-body text-xs text-text-secondary mb-2 block">Category</label>
            <div className="flex gap-2 flex-wrap">
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  className={`px-3 py-2 rounded-lg font-body text-sm transition-all ${
                    formData.category === cat 
                      ? 'bg-[var(--accent)] text-black font-semibold' 
                      : 'bg-surface-elevated text-text-secondary border border-transparent hover:border-[var(--accent)]'
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, category: cat }))}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="font-body text-xs text-text-secondary mb-2 block">Date</label>
            <input
              type="date"
              className="input-field"
              value={formData.date}
              onChange={e => setFormData(prev => ({ ...prev, date: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="font-body text-xs text-text-secondary mb-2 block">Priority</label>
            <div className="flex gap-2">
              {priorities.map(p => (
                <button
                  key={p}
                  type="button"
                  className={`flex-1 py-2 rounded-lg font-body text-sm capitalize transition-all ${
                    formData.priority === p
                      ? 'border-2 border-[var(--accent)] text-[var(--accent)] font-semibold'
                      : p === 'low'
                        ? 'bg-surface-elevated text-text-muted border border-transparent hover:border-[var(--accent)]'
                        : p === 'medium'
                          ? 'bg-surface-elevated text-yellow-400 border border-transparent hover:border-[var(--accent)]'
                          : 'bg-surface-elevated text-red-400 border border-transparent hover:border-[var(--accent)]'
                  }`}
                  onClick={() => setFormData(prev => ({ ...prev, priority: p }))}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="font-body text-xs text-text-secondary mb-2 block">Notes (optional)</label>
            <textarea
              className="input-field resize-none"
              rows={3}
              placeholder="Add any additional notes..."
              value={formData.notes}
              onChange={e => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            />
          </div>
          
          <div className="flex items-center gap-3">
            <label className="font-body text-sm text-text-primary">Recurring</label>
            <button
              type="button"
              className={`w-10 h-5 rounded-full transition-all border ${formData.recurring ? 'border-[var(--accent)]' : 'border-surface-elevated'}`}
              onClick={() => setFormData(prev => ({ ...prev, recurring: !prev.recurring }))}
            >
              <div className={`w-4 h-4 rounded-full transition-transform ${formData.recurring ? 'bg-[var(--accent)] translate-x-5' : 'bg-text-muted translate-x-0.5'}`} />
            </button>
          </div>
          
          {formData.recurring && (
            <div className="flex flex-col gap-3 p-3 bg-surface rounded-lg">
              <div className="flex items-center gap-3">
                <label className="font-body text-xs text-text-secondary">Repeat for</label>
                <input
                  type="number"
                  className="input-field w-16 text-center"
                  min={1}
                  value={formData.recurringDays}
                  onChange={e => setFormData(prev => ({ ...prev, recurringDays: parseInt(e.target.value) || 0 }))}
                  disabled={formData.recurringIndefinite}
                />
                <span className="font-body text-xs text-text-secondary">days</span>
              </div>
              
              <div className="flex items-center gap-3">
                <label className="font-body text-xs text-text-secondary">Until stopped</label>
                <button
                  type="button"
                  className={`w-10 h-5 rounded-full transition-all border ${formData.recurringIndefinite ? 'border-[var(--accent)]' : 'border-surface-elevated'}`}
                  onClick={() => setFormData(prev => ({ ...prev, recurringIndefinite: !prev.recurringIndefinite }))}
                >
                  <div className={`w-4 h-4 rounded-full transition-transform ${formData.recurringIndefinite ? 'bg-[var(--accent)] translate-x-5' : 'bg-text-muted translate-x-0.5'}`} />
                </button>
              </div>
              
              <div>
                <label className="font-body text-xs text-text-secondary mb-2 block">Days of week</label>
                <div className="flex gap-2">
                  {weekdays.map((day) => (
                    <button
                      key={day.id}
                      type="button"
                      className={`w-8 h-8 rounded-lg font-body text-sm transition-all ${
                        formData.recurringWeekdays.includes(day.id)
                          ? 'bg-[var(--accent)] text-black font-semibold'
                          : 'bg-surface-elevated text-text-secondary border border-transparent hover:border-[var(--accent)]'
                      }`}
                      onClick={() => toggleWeekday(day.id)}
                    >
                      {day.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          
          <button type="submit" className="btn-primary mt-auto">
            {editTask ? 'Update Task' : 'Add Task'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddTaskPanel