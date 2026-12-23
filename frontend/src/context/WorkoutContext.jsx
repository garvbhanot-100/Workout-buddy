import { createContext, useReducer } from 'react'

export const WorkoutContext = createContext()

const workoutReducer = (state, action) => {
  switch (action.type) {
    case 'SET_WORKOUTS':
      return { workouts: action.payload }
    case 'ADD_WORKOUT':
      // new one goes on top
      return { workouts: [action.payload, ...(state.workouts || [])] }
    case 'DELETE_WORKOUT':
      return {
        workouts: state.workouts.filter((w) => w._id !== action.payload)
      }
    default:
      return state
  }
}

export const WorkoutProvider = ({ children }) => {
  const [state, dispatch] = useReducer(workoutReducer, { workouts: null })

  return (
    <WorkoutContext.Provider value={{ ...state, dispatch }}>
      {children}
    </WorkoutContext.Provider>
  )
}
