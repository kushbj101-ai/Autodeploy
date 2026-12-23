
# 🚀 AutoDeploy - Automated CI/CD Pipeline

AutoDeploy is an end-to-end DevOps project that automates
application building, container testing, cloud deployment
and health monitoring using Jenkins, Docker, GitHub,
Bash scripting and Render.

## Tech Stack

- Node.js
- Express.js
- HTML, CSS and JavaScript
- Git and GitHub
- Docker
- Jenkins
- Groovy
- Bash Scripting
- Render Cloud

## Project Features

- Automated source code checkout
- Docker image building
- Automated container health testing
- Secure credential management
- Automated cloud deployment
- Application health monitoring
- Temporary container cleanup
- Automatic GitHub change detection using Poll SCM

## CI/CD Architecture


## Project Structure

    Autodeploy/
    ├── public/
    │   ├── index.html
    │   ├── style.css
    │   └── script.js
    ├── scripts/
    │   ├── build.sh
    │   ├── test.sh
    │   ├── deploy.sh
    │   ├── healthcheck.sh
    │   └── cleanup.sh
    ├── index.js
    ├── package.json
    ├── package-lock.json
    ├── Dockerfile
    ├── Jenkinsfile
    ├── .dockerignore
    ├── .gitignore
    └── README.md

## Run Locally

    npm install
    npm start

## Run Using Docker

    docker build -t autodeploy .
    docker run -p 3000:3000 autodeploy

## API Endpoints

- GET /health - Application health status
- GET /api/status - Application runtime information

## CI/CD Pipeline Stages

1. Source Code Checkout
2. Docker Image Build
3. Container Testing
4. Render Deployment
5. Application Health Check
6. Resource Cleanup

## Security

The Render deployment hook is securely stored
using Jenkins Secret Text credentials.

## Current Limitations

- Render rebuilds the application from GitHub.
- Health checks verify availability, not commit identity.
- Jenkins runs on a local Windows machine.

## Future Improvements

- Docker Buildx integration
- Deployment version verification
- Prometheus and Grafana monitoring
- Kubernetes deployment
- Automated rollback

## Author

Kush Bhardwaj
DevOps Enthusiast
