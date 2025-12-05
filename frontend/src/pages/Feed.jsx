import { useState, useEffect } from 'react'
import { api } from '../utils/api'
import ActivityCard from '../components/ActivityCard'
import PostActivity from '../components/PostActivity'

function Feed({ user }) {
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadActivities = async () => {
    try {
      setLoading(true)
      const data = await api.getActivities()
      setActivities(data.activities)
      setError('')
    } catch (err) {
      setError('Failed to load activities')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadActivities()
  }, [])

  const handleActivityPosted = () => {
    loadActivities()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="py-8 px-4 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Activity Feed</h1>
        <p className="text-gray-600">See what everyone is up to!</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {activities.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏃</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No activities yet</h2>
          <p className="text-gray-600 mb-6">Be the first to post your workout!</p>
        </div>
      ) : (
        <div className="space-y-0">
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      )}

      <PostActivity user={user} onActivityPosted={handleActivityPosted} />
    </div>
  )
}

export default Feed
