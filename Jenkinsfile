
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

        // Docker configuration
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
                    echo ===== ENVIRONMENT CHECK =====

                    echo Checking Docker executable...
                    if not exist "%DOCKER_CLI%" (
                        echo ERROR: Docker executable not found!
                        exit /b 1
                    )
                    echo Docker executable found.

                    echo Checking Docker Compose executable...
                    if not exist "%COMPOSE_CLI%" (
                        echo ERROR: Docker Compose executable not found!
                        exit /b 1
                    )
                    echo Docker Compose executable found.

                    echo Checking Docker configuration...
                    if not exist "%DOCKER_CONFIG%\\config.json" (
                        echo WARNING: Docker config.json not found.
                    )

                    echo Environment check completed.
                '''
            }
        }

        // 3. Diagnose Docker access from Jenkins
        stage('Docker Access Diagnostic') {
            steps {
                bat '''
                    echo ===== JENKINS ACCOUNT =====
                    whoami

                    echo ===== JENKINS USER PROFILE =====
                    echo %USERPROFILE%

                    echo ===== DOCKER CLIENT =====
                    "%DOCKER_CLI%" --version

                    echo ===== DOCKER ENGINE CONNECTION =====
                    "%DOCKER_CLI%" --context desktop-linux version

                    echo ===== DOCKER ENGINE INFORMATION =====
                    "%DOCKER_CLI%" --context desktop-linux info

                    echo ===== DOCKER COMPOSE =====
                    "%COMPOSE_CLI%" version

                    echo ===== DOCKER ACCESS SUCCESSFUL =====
                '''
            }
        }

        // 4. Install frontend dependencies
        stage('Frontend Dependencies') {
            steps {
                dir('frontend') {
                    bat 'npm ci'
                }
            }
        }

        // 5. Install backend dependencies
        stage('Backend Dependencies') {
            steps {
                dir('backend') {
                    bat 'npm ci'
                }
            }
        }

        // 6. Frontend lint
        stage('Frontend Lint') {
            steps {
                dir('frontend') {
                    bat 'npm run lint'
                }
            }
        }

        // 7. Frontend production build
        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    bat 'npm run build'
                }
            }
        }

        // 8. Backend syntax validation
        stage('Backend Validation') {
            steps {
                dir('backend') {
                    bat 'node --check api/index.js'
                }
            }
        }

        // 9. Backend Docker image
        stage('Backend Docker Build') {
            steps {
                bat '''
                    "%DOCKER_CLI%" --context desktop-linux build ^
                    -t %BACKEND_IMAGE%:%BUILD_NUMBER% ^
                    -f backend/Dockerfile backend
                '''
            }
        }

        // 10. Frontend Docker image
        stage('Frontend Docker Build') {
            steps {
                bat '''
                    "%DOCKER_CLI%" --context desktop-linux build ^
                    -t %FRONTEND_IMAGE%:%BUILD_NUMBER% ^
                    -f frontend/Dockerfile frontend
                '''
            }
        }

        // 11. Verify generated Docker images
        stage('Verify Docker Images') {
            steps {
                bat '''
                    echo ===== GENERATED DOCKER IMAGES =====

                    "%DOCKER_CLI%" --context desktop-linux images

                    echo ===== IMAGE VERIFICATION COMPLETED =====
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Literacy Gardeners CI/CD pipeline completed!'
            echo 'Frontend dependencies installed.'
            echo 'Backend dependencies installed.'
            echo 'Frontend lint passed.'
            echo 'Frontend production build passed.'
            echo 'Backend validation passed.'
            echo 'Backend Docker image built successfully.'
            echo 'Frontend Docker image built successfully.'
            echo 'Docker images verified.'
        }

        failure {
            echo 'FAILED: Literacy Gardeners CI/CD pipeline.'
            echo 'Check the failed stage in Console Output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
