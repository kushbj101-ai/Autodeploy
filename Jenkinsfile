
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        skipDefaultCheckout()
        timestamps()
    }

    environment {
        PATH = "C:\\Users\\kushb\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin;C:\\Program Files\\Git\\bin;${env.PATH}"

        RENDER_URL = 'https://autodeploy-dll8.onrender.com'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Fetching source code from GitHub...'

                script {
                    def scmVars = checkout scm
                    env.EXPECTED_COMMIT = scmVars.GIT_COMMIT

                    echo "Expected Commit: ${env.EXPECTED_COMMIT}"
                }
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image...'

                bat '"C:\\Program Files\\Git\\bin\\bash.exe" scripts/build.sh'
            }
        }

        stage('Container Testing') {
            steps {
                echo 'Testing Docker container...'

                bat '"C:\\Program Files\\Git\\bin\\bash.exe" scripts/test.sh'
            }
        }

        stage('Deploy to Render') {
            steps {
                echo 'Deploying application to Render...'

                withCredentials([
                    string(
                        credentialsId: 'render-deploy-hook',
                        variable: 'RENDER_DEPLOY_HOOK'
                    )
                ]) {
                    bat '"C:\\Program Files\\Git\\bin\\bash.exe" scripts/deploy.sh'
                }
            }
        }

        stage('Deployment Verification') {
            steps {
                echo 'Verifying application health and Git commit...'

                bat '"C:\\Program Files\\Git\\bin\\bash.exe" scripts/healthcheck.sh'
            }
        }
    }

    post {
        always {
            echo 'Cleaning temporary resources...'

            bat '"C:\\Program Files\\Git\\bin\\bash.exe" scripts/cleanup.sh'
        }

        success {
            echo 'CI/CD Pipeline completed successfully!'
            echo 'Latest deployment verified!'
        }

        failure {
            echo 'CI/CD Pipeline failed!'
        }
    }
}
