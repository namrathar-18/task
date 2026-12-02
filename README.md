# Task Manager

Simple task app (Node.js + Express + HTML/CSS/JS) with CI/CD.

## Run locally
    npm install
    npm start        # http://localhost:3000
    npm test

## Docker
    docker build -t task-app .
    docker run -d -p 3000:3000 task-app

## CI/CD
- GitHub Actions: `.github/workflows/ci-cd.yml` (install -> test -> docker build -> deploy)
- Jenkins: `Jenkinsfile` (checkout -> install -> test -> docker build -> deploy)
