import { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import { useWorkoutContext } from '../hooks/useWorkoutContext'

function WorkoutCard({ workout }) {
  const { dispatch } = useWorkoutContext()
  const [error, setError] = useState('')

  const handleDelete = async () => {
    setError('')

    try {
      const res = await fetch(`/api/workouts/${workout._id}`, {
        method: 'DELETE'
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
        return
      }

      dispatch({ type: 'DELETE_WORKOUT', payload: data._id })
    } catch (err) {
      setError('Could not delete, try again')
    }
  }

  return (
    <div className="workout-card">
      <h4>{workout.title}</h4>
      <p>
        <strong>Load (in Kgs):</strong> {workout.load}
      </p>
      <p>
        <strong>Reps:</strong> {workout.reps}
      </p>
      <p>
        {formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}
      </p>
      {error && <p className="card-error">{error}</p>}

      <button className="delete-btn" onClick={handleDelete} aria-label="Delete workout">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d="M9 3h6l1 2h4v2H4V5h4l1-2zM6 8h12l-1 13H7L6 8zm3 2v9h2v-9H9zm4 0v9h2v-9h-2z" />
        </svg>
      </button>
    </div>
  )
}

export default WorkoutCard
