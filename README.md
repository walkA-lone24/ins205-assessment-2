# 🧮 Calc-100

A simple, frontend-only basic calculator web app with a retro desktop-calculator look.

## Features

- Addition, subtraction, multiplication, division
- Percent (%) and sign toggle (±)
- Clear (C) to reset
- Full keyboard support (numbers, `+ - * /`, `Enter`/`=`, `Escape` to clear)
- Running operation shown above the main display
- Handles divide-by-zero and overflow gracefully (shows "Error")

## Tech Stack

- **HTML, CSS, JavaScript** — no frameworks, no backend, no build step
- **Google Fonts** (Space Mono, Nunito Sans) — loaded via CDN link
- **nginx** (via Docker) — serves the static files in production
- **Docker** — containerizes the app for consistent, portable deployment

## Project Structure

```
calculator-app/
├── index.html      # Page structure
├── style.css        # Styling
├── app.js           # Calculator logic and keyboard handling
├── Dockerfile        # Container build instructions
└── .dockerignore
```

## Running with Docker

### 1. Build the image

```bash
docker build -t techbishop24/calculator-app:v1 .
```

### 2. Run the container

```bash
docker run -p 8080:80 techbishop24/calculator-app:v1
```

### 3. Open in your browser

Visit `http://localhost:8080`

## Pulling from Docker Hub

This image is also published publicly on Docker Hub:

```bash
docker pull techbishop24/calculator-app:v1
docker run -p 8080:80 techbishop24/calculator-app:v1
```

🔗 [Docker Hub Repository](https://hub.docker.com/r/techbishop24/calculator-app)

## How It Works

- All calculation logic runs client-side in `app.js`; there's no backend or database involved.
- The Dockerfile uses the lightweight `nginx:alpine` base image to serve the static files, keeping the final image small.

## Author

Built by [walkA-lone24](https://github.com/walkA-lone24).
