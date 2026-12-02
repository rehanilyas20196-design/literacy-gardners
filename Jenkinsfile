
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

        DOCKER_CLI = 'C:\\Users\\gujja\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe'

        COMPOSE_CLI = 'C:\\Users\\gujja\\.docker\\cli-plugins\\docker-compose.exe'
    }

    stages {

        // 1. Checkout source code from GitHub
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        // 2. Check installed development tools
        stage('Environment Check') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'git --version'

                // Check Docker CLI
                bat '"%DOCKER_CLI%" --version'

                // Check Docker Compose
                bat '"%COMPOSE_CLI%" version'

                // Check Docker Engine connectivity
                bat '"%DOCKER_CLI%" info'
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

        // 5. Check frontend code quality
        stage('Frontend Lint') {
            steps {
                dir('frontend') {
                    bat 'npm run lint'
                }
            }
        }

        // 6. Build frontend application
        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    bat 'npm run build'
                }
            }
        }

        // 7. Validate backend JavaScript syntax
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
                bat '"%DOCKER_CLI%" build -t %BACKEND_IMAGE%:%BUILD_NUMBER% -f backend/Dockerfile backend'
            }
        }

        // 9. Build frontend Docker image
        stage('Frontend Docker Build') {
            steps {
                bat '"%DOCKER_CLI%" build -t %FRONTEND_IMAGE%:%BUILD_NUMBER% -f frontend/Dockerfile frontend'
            }
        }
    }

    post {

        success {
            echo 'SUCCESS: Literacy Gardeners CI pipeline completed!'
            echo 'Frontend dependencies installed successfully.'
            echo 'Backend dependencies installed successfully.'
            echo 'Frontend lint and production build passed.'
            echo 'Backend syntax validation passed.'
            echo 'Frontend Docker image created.'
            echo 'Backend Docker image created.'
        }

        failure {
            echo 'FAILED: Literacy Gardeners CI pipeline.'
            echo 'Check Console Output for the failed stage.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
