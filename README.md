# Ritu Kushwaha — Portfolio (MERN + Bootstrap)

A full-stack portfolio site: React (Vite) + Bootstrap 5 on the frontend,
Express + MongoDB on the backend. Projects are served from a database via
a REST API, and the contact form saves messages to MongoDB.

## Project structure

```
portfolio/
  server/      Express API + MongoDB models
  client/      React frontend (Vite + Bootstrap)
```

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env` if needed — by default it expects a local MongoDB at
`mongodb://127.0.0.1:27017/portfolio`. If you use MongoDB Atlas instead,
paste your Atlas connection string into `MONGO_URI`.

Seed some starter projects (edit `seed.js` first to use your real projects,
or add/edit them later via the API):

```bash
npm run seed
```

Start the API server:

```bash
npm run dev
```

This runs on **http://localhost:5000**. Visit
`http://localhost:5000/api/health` to confirm it's connected.

## 2. Frontend setup

In a second terminal:

```bash
cd client
npm install
npm run dev
```

This runs on **http://localhost:5173** and proxies `/api/*` requests to the
backend automatically (configured in `vite.config.js`), so both servers
need to be running at the same time while you develop.

## 3. Add your resume

Drop your real resume PDF into `client/public/` and name it `resume.pdf`.
The "Download resume" button already links to `/resume.pdf`.

## 4. Customize your content

- **Experience / education** — edit `client/src/components/Experience.jsx`
  (replace `"IT Company"` with your actual employer name).
- **Skills** — edit the `SKILL_GROUPS` array in
  `client/src/components/Skills.jsx`.
- **Projects** — either edit `server/seed.js` and re-run `npm run seed`, or
  send requests to the API directly, e.g.:

  ```bash
  curl -X POST http://localhost:5000/api/projects \
    -H "Content-Type: application/json" \
    -d '{"title":"My Project","description":"What it does","tech":["React","Node"],"githubUrl":"https://github.com/...","featured":true}'
  ```

- **Contact form submissions** — stored in MongoDB in the `contacts`
  collection. View them anytime at `http://localhost:5000/api/contact`.

## 5. Build for production

```bash
cd client
npm run build
```

This outputs static files to `client/dist/`, which you can deploy to
Vercel, Netlify, or any static host. Deploy the `server/` folder separately
to a Node host (Render, Railway, etc.) and set `MONGO_URI` and
`CLIENT_ORIGIN` (your deployed frontend URL) as environment variables
there.

## Tech stack

- **Frontend:** React 18, Vite, Bootstrap 5, custom CSS theme
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
