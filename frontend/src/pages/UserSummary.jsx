import { useState, useEffect } from 'react'
import { api, getPhotoUrl } from '../utils/api'
import Calendar from '../components/Calendar'
import PostActivity from '../components/PostActivity'

const ACTIVITY_EMOJIS = {
  running: '🏃',
  gym: '🏋️',
  yoga: '🧘',
  cycling: '🚴',
  swimming: '🏊',
  walking: '🚶',
  sports: '⚽',
  other: '💪',
}

function UserSummary({ user }) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [activeDates, setActiveDates] = useState([])
  const [currentStreak, setCurrentStreak] = useState(0)
  const [longestStreak, setLongestStreak] = useState(0)
  const [selectedDateActivities, setSelectedDateActivities] = useState([])
  const [selectedDay, setSelectedDay] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadSummary = async () => {
    try {
      setLoading(true)
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth() + 1

      const data = await api.getUserSummary(user.id, year, month)
      setActiveDates(data.activeDates)
      setCurrentStreak(data.currentStreak)
      setLongestStreak(data.longestStreak)
      setError('')
    } catch (err) {
      setError('Failed to load summary')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSummary()
  }, [currentDate, user.id])

  const handleDateClick = async (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    if (!activeDates.includes(dateStr)) {
      return
    }

    try {
      setSelectedDay(day)
      const data = await api.getActivitiesByDate(user.id, dateStr)
      setSelectedDateActivities(data.activities)
    } catch (err) {
      console.error('Failed to load activities for date:', err)
    }
  }

  const handlePreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
    setSelectedDay(null)
    setSelectedDateActivities([])
  }

  const handleNextMonth = () => {
    const today = new Date()
    const nextMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)

    if (nextMonth <= today) {
      setCurrentDate(nextMonth)
      setSelectedDay(null)
      setSelectedDateActivities([])
    }
  }

  const handleActivityPosted = () => {
    loadSummary()
  }

  const isCurrentMonth = () => {
    const today = new Date()
    return (
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="py-8 px-4 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Profile</h1>
        <p className="text-gray-600">Track your progress and streaks</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Streak Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-medium mb-1">Current Streak</p>
              <p className="text-4xl font-bold">{currentStreak}</p>
              <p className="text-orange-100 text-sm mt-1">
                {currentStreak === 1 ? 'day' : 'days'}
              </p>
            </div>
            <div className="text-6xl">🔥</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400 to-indigo-500 text-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium mb-1">Longest Streak</p>
              <p className="text-4xl font-bold">{longestStreak}</p>
              <p className="text-purple-100 text-sm mt-1">
                {longestStreak === 1 ? 'day' : 'days'}
              </p>
            </div>
            <div className="text-6xl">🏆</div>
          </div>
        </div>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePreviousMonth}
          className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ← Previous
        </button>
        <button
          onClick={handleNextMonth}
          disabled={isCurrentMonth()}
          className={`px-4 py-2 rounded-lg transition-colors ${
            isCurrentMonth()
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          Next →
        </button>
      </div>

      {/* Calendar */}
      <Calendar
        activeDates={activeDates}
        currentMonth={currentDate.getMonth()}
        currentYear={currentDate.getFullYear()}
        onDateClick={handleDateClick}
      />

      {/* Selected Date Activities */}
      {selectedDay && selectedDateActivities.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Activities on {currentDate.toLocaleString('en-US', { month: 'long' })} {selectedDay}
          </h2>
          <div className="space-y-4">
            {selectedDateActivities.map((activity) => (
              <div
                key={activity.id}
                className="bg-white rounded-lg shadow-md p-6 fade-in"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">
                      {ACTIVITY_EMOJIS[activity.activity_type] || '💪'}
                    </span>
                    <div>
                      <h3 className="font-bold text-lg capitalize">{activity.activity_type}</h3>
                      <p className="text-gray-600">{activity.duration} minutes</p>
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(activity.created_at).toLocaleTimeString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                {activity.photo_path && (
                  <img
                    src={getPhotoUrl(activity.photo_path)}
                    alt={`${activity.activity_type} activity`}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                )}

                {activity.notes && (
                  <p className="text-gray-700">{activity.notes}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <PostActivity user={user} onActivityPosted={handleActivityPosted} />
    </div>
  )
}

export default UserSummary
