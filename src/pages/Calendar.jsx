import { useState } from 'react'
import CalendarView from '../components/CalendarView'
import DayDrawer from '../components/DayDrawer'
import AddTaskPanel from '../components/AddTaskPanel'

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [addPanelOpen, setAddPanelOpen] = useState(false)
  
  const handleDayClick = (date) => {
    setSelectedDate(date)
    setDrawerOpen(true)
  }
  
  const handleAddFromDrawer = () => {
    setAddPanelOpen(true)
  }
  
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-display text-2xl font-bold mb-6">Calendar</h1>
      <CalendarView onDayClick={handleDayClick} />
      <DayDrawer 
        date={selectedDate} 
        isOpen={drawerOpen} 
        onClose={() => setDrawerOpen(false)}
        onAdd={handleAddFromDrawer}
      />
      <AddTaskPanel isOpen={addPanelOpen} onClose={() => setAddPanelOpen(false)} />
    </div>
  )
}

export default Calendar