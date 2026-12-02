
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

        // Add Docker CLI to Jenkins PATH on Windows
        PATH+DOCKER = 'C:\\Program Files\\Docker\\Docker\\resources\\bin'
    }

    stages {

        // 1. Checkout GitHub repository
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        // 2. Verify installed tools and Docker Engine
        stage('Environment Check') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'git --version'
                bat 'docker --version'
                bat 'docker compose version'

                // Verify Docker Engine is running
                bat 'docker info'
            }
        }

        // 3. Install frontend dependencies
        stage('Frontend Dependencies') {
            steps {
                dir('frontend') {
                    bat 'npm ci'
                }
            }
        }

        // 4. Install backend dependencies
        stage('Backend Dependencies') {
            steps {
                dir('backend') {
                    bat 'npm ci'
                }
            }
        }

        // 5. Frontend linting
        stage('Frontend Lint') {
            steps {
                dir('frontend') {
                    bat 'npm run lint'
                }
            }
        }

        // 6. Build Next.js frontend
        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    bat 'npm run build'
                }
            }
        }

        // 7. Backend syntax validation
        stage('Backend Validation') {
            steps {
                dir('backend') {
                    bat 'node --check api/index.js'
                }
            }
        }

        // 8. Build backend Docker image
        stage('Backend Docker Build') {
            steps {
                bat 'docker build -t %BACKEND_IMAGE%:%BUILD_NUMBER% -f backend/Dockerfile backend'
            }
        }

        // 9. Build frontend Docker image
        stage('Frontend Docker Build') {
            steps {
                bat 'docker build -t %FRONTEND_IMAGE%:%BUILD_NUMBER% -f frontend/Dockerfile frontend'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Literacy Gardeners CI pipeline completed!'
            echo 'Frontend dependencies installed.'
            echo 'Backend dependencies installed.'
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
