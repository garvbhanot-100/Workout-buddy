import { useEffect, useState } from 'react'
import WorkoutCard from './components/WorkoutCard'
import WorkoutForm from './components/WorkoutForm'
import { useWorkoutContext } from './hooks/useWorkoutContext'

function App() {
  const { workouts, dispatch } = useWorkoutContext()
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const res = await fetch('/api/workouts')
        const data = await res.json()

        if (!res.ok) {
          setError(data.error)
          return
        }

        dispatch({ type: 'SET_WORKOUTS', payload: data })
      } catch (err) {
        setError('Could not reach the server')
      }
    }

    fetchWorkouts()
  }, [dispatch])

  return (
    <>
      <header>
        <div className="container">
          <h1>Workout Budyyy</h1>
        </div>
      </header>

      <main className="container home">
        <section className="workout-list">
          {error && <p className="error">{error}</p>}
          {!error && !workouts && <p>Loading...</p>}
          {workouts && workouts.length === 0 && <p>No workouts yet. Add one!</p>}
          {workouts &&
            workouts.map((workout) => (
              <WorkoutCard key={workout._id} workout={workout} />
            ))}
        </section>

        <WorkoutForm />
      </main>
    </>
  )
}

export default App
