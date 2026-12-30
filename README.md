
# 🚀 AutoDeploy — Automated CI/CD & Application Monitoring

![Jenkins](https://img.shields.io/badge/Jenkins-CI%2FCD-D24939?style=for-the-badge&logo=jenkins&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containerization-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-Version_Control-181717?style=for-the-badge&logo=github&logoColor=white)
![Bash](https://img.shields.io/badge/Bash-Automation-4EAA25?style=for-the-badge&logo=gnubash&logoColor=white)
![Render](https://img.shields.io/badge/Render-Cloud_Deployment-46E3B7?style=for-the-badge&logo=render&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=node.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

> Automating development, simplifying deployment,
> and monitoring application performance.

---

## 📌 Project Overview

AutoDeploy is an end-to-end DevOps automation and application
monitoring project designed to streamline the software delivery
lifecycle using Jenkins, Docker, GitHub, Bash scripting and Render.

The system automatically detects source code changes, builds
Docker images, performs container health testing, triggers cloud
deployment and verifies the deployed Git commit.

The application also features a modern, responsive, multi-page
DevOps monitoring console that provides live application
information, API response-time analytics, connection reliability
statistics and browser-session activity logs.

---

## ✨ Key Features

### ⚙️ CI/CD Automation

- Automated Jenkins declarative pipeline.
- Automatic GitHub change detection using SCM polling.
- Automated source code checkout.
- Docker image building and version tagging.
- Temporary container testing.
- Automated Render cloud deployment.
- Git commit-based deployment verification.
- Secure deployment credential management.
- Automatic resource cleanup.

### 📊 Application Monitoring

- Live application connectivity status.
- Real-time server uptime counter.
- Application version tracking.
- Runtime environment information.
- Operating system information.
- Application build information.
- Live API response-time charts.
- Minimum, maximum and average response time.
- Successful and failed request statistics.
- Browser-session connection success rate.
- Automatic refresh every five seconds.
- Manual refresh functionality.

### 🎨 Modern Frontend

- Four independent application pages.
- Consistent professional navigation sidebar.
- Responsive desktop and mobile layout.
- Premium dark navy and teal theme.
- Interactive monitoring cards.
- Animated connection status indicators.
- CI/CD architecture visualization.
- Dedicated activity history page.
- Activity filtering and CSV export.
- Session storage for monitoring history across page navigation.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| Git | Version control |
| GitHub | Source code management |
| Jenkins | CI/CD pipeline automation |
| Groovy | Declarative pipeline scripting |
| Docker | Application containerization |
| Bash | Build, test and deployment automation |
| Render | Cloud application hosting |
| Node.js | Backend runtime |
| Express.js | Web server and REST APIs |
| HTML5 | Multi-page frontend structure |
| CSS3 | Responsive design and animations |
| JavaScript | Monitoring, analytics and interactivity |
| Canvas API | Response-time chart visualization |
| Session Storage | Browser-session monitoring history |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Developer] --> B[GitHub Repository]
    B -->|SCM Polling| C[Jenkins CI/CD Pipeline]
    C --> D[Source Code Checkout]
    D --> E[Docker Image Build]
    E --> F[Container Health Testing]
    F --> G{Test Passed?}
    G -->|No| P[Pipeline Failure]
    G -->|Yes| H[Render Deploy Hook]
    H --> I[Render Cloud Deployment]
    B -->|Source Code and Dockerfile| I
    I --> J[Health and Git Commit Verification]
    J --> K{Healthy and Expected Commit?}
    K -->|Yes| L[Deployment Verified]
    K -->|No| M{Retries Remaining?}
    M -->|Yes| J
    M -->|No| P
    L --> O[Resource Cleanup]
    P --> O
```

Jenkins builds and tests a local Docker image before triggering
Render deployment.

Render independently rebuilds the application from the GitHub
repository. The pipeline verifies the deployed source commit
before declaring success.

---

## 🖥️ Multi-Page Application Dashboard

The application has four dedicated pages, each providing
a different aspect of application monitoring and DevOps
workflow visualization.

### 1️⃣ Overview Dashboard

The main dashboard provides a centralized view of the
application's runtime information.

Features:

- Application connectivity status.
- Live server uptime.
- API response time.
- Application version.
- Runtime environment.
- Operating system.
- Build number.
- Connection health visualization.
- Minimum, maximum and average response time.
- Quick navigation to monitoring and pipeline pages.

### 2️⃣ Application Monitoring

The monitoring page provides detailed application
performance analytics.

Features:

- Live response-time chart.
- Last 40 successful request samples.
- Successful request counter.
- Failed request counter.
- Connection success-rate visualization.
- Minimum response time.
- Maximum response time.
- Average response time.
- Total collected samples.

### 3️⃣ CI/CD Pipeline

The pipeline page provides a visual representation
of the configured DevOps infrastructure.

Features:

- GitHub-to-Render architecture visualization.
- Jenkins pipeline stage descriptions.
- Source branch information.
- SCM polling configuration.
- Bash automation script descriptions.
- Deployment verification workflow.
- GitHub repository access.
- Render cloud console access.

The page represents the configured CI/CD architecture
rather than retrieving live Jenkins execution data.

### 4️⃣ Activity Logs

The activity page provides browser-observed API
request history.

Features:

- Successful and failed API requests.
- Request timestamps.
- Response-time information.
- Status-based filtering.
- CSV log export.
- Clear activity history.
- Up to 100 recent activity records.
- Browser-session request statistics.

---

## 🔗 Application Routes

| Route | Page |
|-------|------|
| / | Overview Dashboard |
| /monitoring.html | Application Monitoring |
| /pipeline.html | CI/CD Pipeline |
| /activity.html | Activity Logs |

---

## ⚙️ Jenkins CI/CD Pipeline

The project implements a declarative Jenkins pipeline
using Groovy and modular Bash automation scripts.

| Stage | Functionality |
|-------|---------------|
| Checkout | Retrieve source code and capture expected commit |
| Docker Build | Build and tag the application image |
| Container Testing | Validate the temporary container |
| Deploy to Render | Trigger cloud deployment |
| Deployment Verification | Verify health and deployed Git commit |
| Cleanup | Remove temporary testing resources |

### Automatic SCM Trigger

```cron
H/2 * * * *
```

Jenkins checks the GitHub repository approximately every
two minutes and automatically triggers the pipeline
when new commits are detected.

---

## 🐳 Docker Containerization

The application uses the Node.js Alpine Docker
base image.

Containerization provides:

- Consistent application runtime environments.
- Dependency isolation.
- Repeatable Docker image builds.
- Application image versioning.
- Non-root container execution.
- Automated application testing.

### Build-Specific Image Tagging

Docker images are tagged using the Jenkins build number.

```text
autodeploy:14
autodeploy:15
autodeploy:16
```

This allows Jenkins to identify the image
associated with a particular build.

---

## 💻 Bash Automation Scripts

| Script | Description |
|--------|-------------|
| build.sh | Builds and tags Docker images |
| test.sh | Starts and tests temporary containers |
| deploy.sh | Triggers Render deployment securely |
| healthcheck.sh | Verifies health and expected Git commit |
| cleanup.sh | Removes temporary testing resources |

The modular scripting structure improves
maintainability, reusability and troubleshooting.

---

## 🔍 Automated Git Commit Verification

Traditional application health checks only confirm
whether an application is responding.

AutoDeploy additionally verifies whether the
expected Git commit has actually been deployed.

```mermaid
flowchart LR
    A[Expected Jenkins Commit] --> C{Compare}
    B[Live Render Commit] --> C
    C -->|Healthy and Match| D[Verified Deployment]
    C -->|Mismatch| E[Retry Verification]
```

### Example Health API Response

```json
{
    "status": "healthy",
    "commit": "148a423cd51996ba836e9b2d3756832398d94150"
}
```

The pipeline continues checking the live application
until the expected commit is available or the
configured retry limit is exceeded.

This prevents Jenkins from prematurely reporting
success while the previous application version
is still running.

---

## 📈 Monitoring Data Flow

```mermaid
flowchart LR
    A[Express.js Backend] --> B[Status API]
    B --> C[JavaScript Fetch]
    C --> D[Monitoring Dashboard]
    C --> E[Response Time Chart]
    C --> F[Activity Logs]
    F --> G[CSV Export]
```

The frontend retrieves application information from
the backend every five seconds.

API response time is calculated using browser-side
request timing. Monitoring history is retained in
session storage while navigating between pages.

The dashboard reports real measured requests rather
than randomly generated statistics.

---

## 🔌 REST API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| /api/status | GET | Returns application runtime information |
| /health | GET | Returns application health and Git commit |

### Example Status API Response

```json
{
    "status": "Running",
    "version": "1.0.0",
    "environment": "production",
    "uptime": 120,
    "platform": "linux",
    "build": "Local",
    "commit": "example-git-commit",
    "timestamp": "2026-12-30T10:00:00.000Z"
}
```

The values above are illustrative. Actual runtime
information is retrieved from the deployed application.

---

## 📂 Project Directory Structure

```text
AutoDeploy/
│
├── public/
│   ├── index.html
│   ├── monitoring.html
│   ├── pipeline.html
│   ├── activity.html
│   ├── style.css
│   └── script.js
│
├── scripts/
│   ├── build.sh
│   ├── test.sh
│   ├── deploy.sh
│   ├── healthcheck.sh
│   └── cleanup.sh
│
├── screenshots/
│
├── index.js
├── package.json
├── package-lock.json
├── Dockerfile
├── Jenkinsfile
├── .dockerignore
├── .gitignore
├── .gitattributes
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Git
- Node.js and npm
- Docker Desktop
- Jenkins
- Git Bash or a compatible Bash environment
- Render account

### Step 1: Clone the Repository

```bash
git clone https://github.com/kushbj101-ai/Autodeploy.git
```

### Step 2: Navigate to the Project

```bash
cd Autodeploy
```

### Step 3: Install Dependencies

```bash
npm ci
```

### Step 4: Start the Application

```bash
npm start
```

Open the application:

http://localhost:3000

---

## 🐳 Running the Application Using Docker

### Build the Image

```bash
docker build -t autodeploy:v1 .
```

### Start the Container

```bash
docker run -d --name autodeploy-container -p 8081:3000 autodeploy:v1
```

### Verify the Running Container

```bash
docker ps
```

### Check Application Logs

```bash
docker logs autodeploy-container
```

### Test Health Endpoint

```bash
curl http://localhost:8081/health
```

### Access the Application

http://localhost:8081

### Remove the Container

```bash
docker rm -f autodeploy-container
```

---

## ☁️ Render Deployment

The application is deployed using a Git-backed
Docker web service on Render.

Configuration:

| Setting | Value |
|---------|-------|
| Runtime | Docker |
| Branch | main |
| Dockerfile | ./Dockerfile |
| Application Port | 3000 |
| Health Check | /health |
| Auto-Deploy | Off |
| Deployment Trigger | Jenkins Deploy Hook |

The Render deployment hook is securely stored
using Jenkins Secret Text credentials.

---

## 🧪 Testing and Validation

| Test Case | Result |
|-----------|--------|
| Automatic SCM Trigger | Passed |
| GitHub Checkout | Passed |
| Docker Image Build | Passed |
| Container Health Test | Passed |
| Render Deployment Trigger | Passed |
| Previous Commit Detection | Passed |
| Expected Commit Verification | Passed |
| Temporary Container Cleanup | Passed |

### Observed Jenkins Build #16

| Metric | Result |
|--------|--------|
| Build Number | 16 |
| Docker Image | autodeploy:16 |
| Pipeline Duration | Approx. 65 seconds |
| Verification Attempts | 3 |
| Commit Verification | Successful |
| Final Build Status | SUCCESS |

During the first two verification attempts,
the previous application commit was detected.

The third attempt confirmed that the expected
Git commit was successfully deployed.

These results refer to an observed successful
pipeline execution.

---

## 📸 Project Screenshots

### Overview Dashboard

<!-- ![Overview](screenshots/dashboard.png) -->

### Application Monitoring Page

<!-- ![Monitoring](screenshots/monitoring.png) -->

### CI/CD Pipeline Page

<!-- ![Pipeline](screenshots/pipeline.png) -->

### Activity Logs Page

<!-- ![Activity Logs](screenshots/activity.png) -->

### Successful Jenkins Pipeline

<!-- ![Jenkins Pipeline](screenshots/jenkins-pipeline.png) -->

### Deployment Commit Verification

<!-- ![Deployment Verification](screenshots/jenkins-console.png) -->

### Docker Images

<!-- ![Docker Images](screenshots/docker-images.png) -->

### Render Cloud Deployment

<!-- ![Render Deployment](screenshots/render-deployment.png) -->

---

## 🔐 Security Implementation

- Jenkins Secret Text credential management.
- Secure Render deployment hook handling.
- Credential masking in Jenkins logs.
- Non-root Docker container execution.
- Environment-based application configuration.
- Exclusion of sensitive files from Git.
- Automatic temporary container cleanup.

---

## ⚠️ Project Limitations

- Jenkins is locally hosted on Windows.
- Jenkins and Docker must remain available for CI execution.
- Render rebuilds the image from GitHub instead of
  deploying the exact locally tested container image.
- Current Docker builds use the legacy builder.
- Monitoring history is browser-session based.
- Connection success rate is not a historical uptime SLA.
- The pipeline page displays configured architecture,
  not live Jenkins build-stage information.
- Automated rollback and centralized monitoring
  are not currently implemented.

---

## 🧭 Future Enhancements

- Prometheus metrics integration.
- Grafana monitoring dashboards.
- Live Jenkins build-status integration.
- Automated rollback.
- Modern Docker Buildx integration.
- Kubernetes container orchestration.
- Infrastructure as Code using Terraform.
- Automated container vulnerability scanning.
- Email and Slack pipeline notifications.
- Historical server-side monitoring.
- Artifact-based immutable container deployment.

---

## 🎯 Learning Outcomes

This project demonstrates practical knowledge of:

- DevOps principles.
- Continuous Integration and Continuous Deployment.
- Git and GitHub workflows.
- Jenkins declarative pipelines.
- Docker containerization.
- Bash scripting and Linux commands.
- Cloud application deployment.
- REST API development.
- Frontend monitoring and visualization.
- Secure credential handling.
- Application health checking.
- Deployment version verification.
- CI/CD troubleshooting.

---

## 👨‍💻 Author

### Kush Bhardwaj

DevOps Enthusiast | Linux | AWS | Jenkins | Docker | CI/CD

GitHub: https://github.com/kushbj101-ai

---

## ⭐ Support

If you find this project helpful, consider starring
the repository.

**AutoDeploy — Automating Development.
Simplifying Deployment.**
