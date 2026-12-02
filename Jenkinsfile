
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        buildDiscarder(logRotator(
            numToKeepStr: '10'
        ))
        timeout(time: 30, unit: 'MINUTES')
    }

    environment {
        FRONTEND_IMAGE = 'literacy-gardeners-frontend'
        BACKEND_IMAGE = 'literacy-gardeners-backend'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Environment Check') {
            steps {
                withEnv(['PATH+DOCKER=C:\\Program Files\\Docker\\Docker\\resources\\bin']) {
                    bat 'node --version'
                    bat 'npm --version'
                    bat 'git --version'
                    bat 'docker --version'
                    bat 'docker compose version'
                    bat 'docker info'
                }
            }
        }

        stage('Frontend Dependencies') {
            steps {
                dir('frontend') {
                    bat 'npm ci'
                }
            }
        }

        stage('Backend Dependencies') {
            steps {
                dir('backend') {
                    bat 'npm ci'
                }
            }
        }

        stage('Frontend Lint') {
            steps {
                dir('frontend') {
                    bat 'npm run lint'
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    bat 'npm run build'
                }
            }
        }

        stage('Backend Validation') {
            steps {
                dir('backend') {
                    bat 'node --check api/index.js'
                }
            }
        }

        stage('Backend Docker Build') {
            steps {
                withEnv(['PATH+DOCKER=C:\\Program Files\\Docker\\Docker\\resources\\bin']) {
                    bat 'docker build -t %BACKEND_IMAGE%:%BUILD_NUMBER% -f backend/Dockerfile backend'
                }
            }
        }

        stage('Frontend Docker Build') {
            steps {
                withEnv(['PATH+DOCKER=C:\\Program Files\\Docker\\Docker\\resources\\bin']) {
                    bat 'docker build -t %FRONTEND_IMAGE%:%BUILD_NUMBER% -f frontend/Dockerfile frontend'
                }
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Literacy Gardeners CI pipeline completed!'
            echo 'Frontend and backend dependencies installed.'
            echo 'Frontend lint and build passed.'
            echo 'Backend validation passed.'
            echo 'Both Docker images built successfully.'
        }

        failure {
            echo 'FAILED: Literacy Gardeners CI pipeline.'
            echo 'Check the failed stage in Jenkins Console Output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
