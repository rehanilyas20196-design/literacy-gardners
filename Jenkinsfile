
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

        // Docker Desktop executable
        DOCKER_CLI = 'C:\\Users\\gujja\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe'

        // Docker Compose executable
        COMPOSE_CLI = 'C:\\Users\\gujja\\.docker\\cli-plugins\\docker-compose.exe'

        // Docker configuration containing desktop-linux context
        DOCKER_CONFIG = 'C:\\Users\\gujja\\.docker'
    }

    stages {

        // 1. Checkout source code
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        // 2. Check development tools
        stage('Environment Check') {
    steps {
        bat 'node --version'
        bat 'npm --version'
        bat 'git --version'

        bat '''
            echo Checking Docker executable...
            dir "C:\\Users\\gujja\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin\\docker.exe"

            echo Checking Docker Compose executable...
            dir "C:\\Users\\gujja\\.docker\\cli-plugins\\docker-compose.exe"

            echo Checking Docker config...
            dir "C:\\Users\\gujja\\.docker"

            echo Checking Docker command...
            where docker
        '''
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

        // 5. Frontend lint
        stage('Frontend Lint') {
            steps {
                dir('frontend') {
                    bat 'npm run lint'
                }
            }
        }

        // 6. Frontend production build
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

        // 8. Backend Docker image
        stage('Backend Docker Build') {
            steps {
                bat '''
                    "%DOCKER_CLI%" --context desktop-linux build ^
                    -t %BACKEND_IMAGE%:%BUILD_NUMBER% ^
                    -f backend/Dockerfile backend
                '''
            }
        }

        // 9. Frontend Docker image
        stage('Frontend Docker Build') {
            steps {
                bat '''
                    "%DOCKER_CLI%" --context desktop-linux build ^
                    -t %FRONTEND_IMAGE%:%BUILD_NUMBER% ^
                    -f frontend/Dockerfile frontend
                '''
            }
        }

        // 10. Verify generated Docker images
        stage('Verify Docker Images') {
            steps {
                bat '"%DOCKER_CLI%" --context desktop-linux images'
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Literacy Gardeners CI pipeline completed!'
            echo 'Frontend dependencies installed.'
            echo 'Backend dependencies installed.'
            echo 'Frontend lint passed.'
            echo 'Frontend production build passed.'
            echo 'Backend validation passed.'
            echo 'Backend Docker image built successfully.'
            echo 'Frontend Docker image built successfully.'
        }

        failure {
            echo 'FAILED: Literacy Gardeners CI pipeline.'
            echo 'Check the failed stage in Console Output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
