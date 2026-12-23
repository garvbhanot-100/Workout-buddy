# Workout Buddy

A small MERN app to keep track of workouts. You can add a workout, see all of them (newest first) and delete them.

Built with React (Vite), Express, MongoDB Atlas and Mongoose. State is handled with Context + useReducer.

## Run it locally

You need Node.js 20 or newer and a MongoDB Atlas cluster.

Backend:

```
cd backend
npm install
```

Copy `.env.example` to `.env` and put your Atlas connection string in `MONGO_URI`. Then:

```
npm run dev
```

It runs on http://localhost:4000

Frontend (in a second terminal):

```
cd frontend
npm install
npm run dev
```

Open the link it shows, usually http://localhost:5173

## API

| Method | Route | What it does |
| --- | --- | --- |
| GET | /api/workouts | get all workouts |
| POST | /api/workouts | add a workout (title, load, reps) |
| DELETE | /api/workouts/:id | delete a workout |

## Deploy on Render

1. Push the project to GitHub.
2. In Render create a new Web Service from the repo. Leave the root directory empty.
3. Build command: `npm install --prefix backend && npm install --prefix frontend --include=dev && npm run build --prefix frontend`
4. Start command: `node backend/server.js`
5. Add `MONGO_URI` under environment variables.
6. In Atlas, under Network Access, allow 0.0.0.0/0.
