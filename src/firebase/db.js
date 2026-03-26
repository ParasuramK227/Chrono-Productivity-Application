import { initializeApp } from 'firebase/app'
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  onSnapshot
} from 'firebase/firestore'
import firebaseConfig from './config'

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const getUserRef = (uid) => `users/${uid}`

export const subscribeToTasks = (uid, callback) => {
  const tasksRef = collection(db, getUserRef(uid), 'tasks')
  const q = query(tasksRef, orderBy('date', 'asc'), orderBy('createdAt', 'asc'))
  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    callback(tasks)
  })
}

export const subscribeToDailyLogs = (uid, callback) => {
  const logsRef = collection(db, getUserRef(uid), 'dailyLogs')
  return onSnapshot(logsRef, (snapshot) => {
    const logs = {}
    snapshot.docs.forEach(doc => {
      logs[doc.id] = doc.data()
    })
    callback(logs)
  })
}

export const subscribeToSettings = (uid, callback) => {
  const settingsRef = doc(db, getUserRef(uid), 'settings')
  return onSnapshot(settingsRef, (snapshot) => {
    callback(snapshot.exists() ? snapshot.data() : null)
  })
}

export const subscribeToLeaderboard = (uid, periodType, callback) => {
  const leaderboardRef = collection(db, getUserRef(uid), 'leaderboard')
  const q = query(
    leaderboardRef, 
    where('periodType', '==', periodType),
    orderBy('completionPercent', 'desc')
  )
  return onSnapshot(q, (snapshot) => {
    const entries = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    callback(entries)
  })
}

export const addTask = async (uid, task) => {
  const tasksRef = collection(db, getUserRef(uid), 'tasks')
  const taskDoc = doc(tasksRef)
  await setDoc(taskDoc, {
    ...task,
    id: taskDoc.id,
    createdAt: new Date().toISOString()
  })
  return taskDoc.id
}

export const updateTask = async (uid, taskId, updates) => {
  const taskRef = doc(db, getUserRef(uid), 'tasks', taskId)
  await updateDoc(taskRef, updates)
}

export const deleteTask = async (uid, taskId) => {
  const taskRef = doc(db, getUserRef(uid), 'tasks', taskId)
  await deleteDoc(taskRef)
}

export const updateDailyLog = async (uid, date, taskId, completed) => {
  const logRef = doc(db, getUserRef(uid), 'dailyLogs', date)
  const logDoc = await getDoc(logRef)
  
  if (logDoc.exists()) {
    const data = logDoc.data()
    const taskCompletion = { ...data.taskCompletion || {} }
    taskCompletion[taskId] = completed
    await updateDoc(logRef, { taskCompletion })
  } else {
    await setDoc(logRef, {
      taskCompletion: { [taskId]: completed },
      date
    })
  }
}

export const updateSettings = async (uid, settings) => {
  const settingsRef = doc(db, getUserRef(uid), 'settings')
  await setDoc(settingsRef, settings, { merge: true })
}

export const addLeaderboardEntry = async (uid, entry) => {
  const leaderboardRef = collection(db, getUserRef(uid), 'leaderboard')
  const entryDoc = doc(leaderboardRef)
  await setDoc(entryDoc, {
    ...entry,
    id: entryDoc.id,
    createdAt: new Date().toISOString()
  })
}

export const getAllDailyLogs = async (uid) => {
  const logsRef = collection(db, getUserRef(uid), 'dailyLogs')
  const snapshot = await getDocs(logsRef)
  const logs = {}
  snapshot.docs.forEach(doc => {
    logs[doc.id] = doc.data()
  })
  return logs
}

export const clearAllData = async (uid) => {
  const tasksRef = collection(db, getUserRef(uid), 'tasks')
  const tasksSnapshot = await getDocs(tasksRef)
  
  for (const taskDoc of tasksSnapshot.docs) {
    await deleteDoc(taskDoc.ref)
  }
  
  const logsRef = collection(db, getUserRef(uid), 'dailyLogs')
  const logsSnapshot = await getDocs(logsRef)
  
  for (const logDoc of logsSnapshot.docs) {
    await deleteDoc(logDoc.ref)
  }
}

export { db }