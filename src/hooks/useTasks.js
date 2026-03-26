import { useEffect, useState } from 'react'
import { useStore } from '../store/useStore'
import { 
  subscribeToTasks, 
  subscribeToDailyLogs,
  addTask as dbAddTask,
  updateTask as dbUpdateTask,
  deleteTask as dbDeleteTask,
  updateDailyLog as dbUpdateDailyLog,
  getAllDailyLogs 
} from '../firebase/db'

export const useTasks = () => {
  const { user, tasks, dailyLogs, setTasks, setDailyLogs, addTask, updateTask, deleteTask, toggleTaskCompletion } = useStore()
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }
    
    setLoading(true)
    
    const unsubTasks = subscribeToTasks(user.uid, (tasksData) => {
      setTasks(tasksData)
      setLoading(false)
    })
    
    const unsubLogs = subscribeToDailyLogs(user.uid, (logsData) => {
      setDailyLogs(logsData)
    })
    
    return () => {
      unsubTasks()
      unsubLogs()
    }
  }, [user?.uid])
  
  const addNewTask = async (taskData) => {
    if (!user) return
    const taskId = await dbAddTask(user.uid, taskData)
    addTask({ ...taskData, id: taskId })
    return taskId
  }
  
  const updateTaskById = async (taskId, updates) => {
    if (!user) return
    await dbUpdateTask(user.uid, taskId, updates)
    updateTask(taskId, updates)
  }
  
  const deleteTaskById = async (taskId) => {
    if (!user) return
    await dbDeleteTask(user.uid, taskId)
    deleteTask(taskId)
  }
  
  const toggleCompletion = async (taskId, date) => {
    const log = dailyLogs[date] || {}
    const completion = log.taskCompletion || {}
    const currentStatus = completion[taskId] || false
    
    if (user) {
      await dbUpdateDailyLog(user.uid, date, taskId, !currentStatus)
    }
    toggleTaskCompletion(taskId, date)
  }
  
  const getTasksForDate = (date) => {
    return tasks.filter(task => task.date === date)
  }
  
  const getCompletionPercentForDate = (date) => {
    const dayTasks = getTasksForDate(date)
    if (dayTasks.length === 0) return 0
    
    const log = dailyLogs[date] || {}
    const completion = log.taskCompletion || {}
    const completed = dayTasks.filter(t => completion[t.id]).length
    
    return Math.round((completed / dayTasks.length) * 100)
  }
  
  const getWeekTasks = (startDate) => {
    const dates = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(startDate)
      d.setDate(d.getDate() + i)
      dates.push(d.toISOString().split('T')[0])
    }
    return tasks.filter(t => dates.includes(t.date))
  }
  
  return {
    tasks,
    dailyLogs,
    loading,
    addTask: addNewTask,
    updateTask: updateTaskById,
    deleteTask: deleteTaskById,
    toggleCompletion,
    getTasksForDate,
    getCompletionPercentForDate,
    getWeekTasks
  }
}

export default useTasks