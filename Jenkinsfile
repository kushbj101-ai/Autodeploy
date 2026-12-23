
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

        steps {
        echo 'Fetching source code from GitHub...'

        script {
            def scmVars = checkout scm
            env.EXPECTED_COMMIT = scmVars.GIT_COMMIT

            echo "Expected Commit: ${env.EXPECTED_COMMIT}"
            }
        }

        stage('Docker Environment Check') {
            steps {
                echo 'Checking Docker and Jenkins environment...'

                bat 'whoami'

                bat 'echo %USERPROFILE%'

                bat 'where docker'

                bat 'docker version'

                echo 'Checking Docker Buildx availability...'

                script {
                    def buildxStatus = bat(
                        script: 'docker buildx version',
                        returnStatus: true
                    )

                    if (buildxStatus == 0) {
                        echo 'Docker Buildx is available!'

                        bat 'docker buildx ls'
                    } else {
                        echo 'WARNING: Jenkins cannot locate Docker Buildx.'
                        echo 'Continuing with existing Docker build configuration.'
                    }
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

        stage('Health Check') {
            steps {
                echo 'Checking deployed application...'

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
        }

        failure {
            echo 'CI/CD Pipeline failed!'
        }
    }
}
