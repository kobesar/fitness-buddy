import { getPhotoUrl } from '../utils/api'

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

function ActivityCard({ activity }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 0) {
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60))
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60))
        return `${diffMinutes}m ago`
      }
      return `${diffHours}h ago`
    } else if (diffDays === 1) {
      return 'Yesterday'
    } else if (diffDays < 7) {
      return `${diffDays}d ago`
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
      })
    }
  }

  const formatActivityType = (type) => {
    return type.charAt(0).toUpperCase() + type.slice(1)
  }

  const photoUrl = getPhotoUrl(activity.photo_path)

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6 fade-in hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {activity.username.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{activity.username}</p>
            <p className="text-xs text-gray-500">{formatDate(activity.created_at)}</p>
          </div>
        </div>
        <div className="text-2xl">
          {ACTIVITY_EMOJIS[activity.activity_type] || '💪'}
        </div>
      </div>

      {/* Photo */}
      {photoUrl && (
        <div className="relative">
          <img
            src={photoUrl}
            alt={`${activity.username}'s ${activity.activity_type} activity`}
            className="w-full activity-photo"
            loading="lazy"
          />
        </div>
      )}

      {/* Content */}
      <div className="px-4 py-4">
        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">
              {ACTIVITY_EMOJIS[activity.activity_type] || '💪'}
            </span>
            <span className="font-semibold text-gray-900">
              {formatActivityType(activity.activity_type)}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{activity.duration} min</span>
          </div>
        </div>

        {activity.notes && (
          <p className="text-gray-700 leading-relaxed">{activity.notes}</p>
        )}

        {activity.activity_date && (
          <p className="text-sm text-gray-500 mt-2">
            📅 {new Date(activity.activity_date + 'T00:00:00').toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </p>
        )}
      </div>
    </div>
  )
}

export default ActivityCard
