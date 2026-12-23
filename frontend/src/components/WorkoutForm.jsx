import { useState } from 'react'
import { useWorkoutContext } from '../hooks/useWorkoutContext'

function WorkoutForm() {
  const { dispatch } = useWorkoutContext()

  const [title, setTitle] = useState('')
  const [load, setLoad] = useState('')
  const [reps, setReps] = useState('')
  const [error, setError] = useState('')
  const [badFields, setBadFields] = useState([])
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setBadFields([])

    try {
      const res = await fetch('/api/workouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, load, reps })
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error)
        setBadFields(data.fields || [])
      } else {
        dispatch({ type: 'ADD_WORKOUT', payload: data })
        setTitle('')
        setLoad('')
        setReps('')
      }
    } catch (err) {
      setError('Could not reach the server')
    }

    setSaving(false)
  }

  return (
    <form className="workout-form" onSubmit={handleSubmit} noValidate>
      <h3>Add a New Workout</h3>

      <label htmlFor="title">Exercise Title:</label>
      <input
        id="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={badFields.includes('title') ? 'invalid' : ''}
      />

      <label htmlFor="load">Load (in Kg's):</label>
      <input
        id="load"
        type="number"
        value={load}
        onChange={(e) => setLoad(e.target.value)}
        className={badFields.includes('load') ? 'invalid' : ''}
      />

      <label htmlFor="reps">Reps:</label>
      <input
        id="reps"
        type="number"
        value={reps}
        onChange={(e) => setReps(e.target.value)}
        className={badFields.includes('reps') ? 'invalid' : ''}
      />

      <button type="submit" disabled={saving}>Add Workout</button>

      {error && <div className="error">{error}</div>}
    </form>
  )
}

export default WorkoutForm
