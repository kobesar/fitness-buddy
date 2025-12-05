/**
 * Calculate streak information from activity dates
 */
function calculateStreaks(activityDates) {
  if (activityDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  // Sort dates in descending order (most recent first)
  const sortedDates = activityDates
    .map(d => new Date(d))
    .sort((a, b) => b - a);

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 1;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const mostRecentDate = new Date(sortedDates[0]);
  mostRecentDate.setHours(0, 0, 0, 0);

  // Check if current streak is active (activity today or yesterday)
  if (mostRecentDate.getTime() === today.getTime() ||
      mostRecentDate.getTime() === yesterday.getTime()) {
    currentStreak = 1;

    // Count consecutive days backwards from most recent
    for (let i = 1; i < sortedDates.length; i++) {
      const currentDate = new Date(sortedDates[i]);
      currentDate.setHours(0, 0, 0, 0);

      const previousDate = new Date(sortedDates[i - 1]);
      previousDate.setHours(0, 0, 0, 0);

      const dayDiff = (previousDate - currentDate) / (1000 * 60 * 60 * 24);

      if (dayDiff === 1) {
        currentStreak++;
      } else if (dayDiff > 1) {
        break;
      }
      // If dayDiff === 0, it's the same day, continue
    }
  }

  // Calculate longest streak
  longestStreak = tempStreak;
  for (let i = 1; i < sortedDates.length; i++) {
    const currentDate = new Date(sortedDates[i]);
    currentDate.setHours(0, 0, 0, 0);

    const previousDate = new Date(sortedDates[i - 1]);
    previousDate.setHours(0, 0, 0, 0);

    const dayDiff = (previousDate - currentDate) / (1000 * 60 * 60 * 24);

    if (dayDiff === 1) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else if (dayDiff > 1) {
      tempStreak = 1;
    }
  }

  longestStreak = Math.max(longestStreak, currentStreak);

  return { currentStreak, longestStreak };
}

module.exports = { calculateStreaks };
