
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

        // Machine-wide Docker CLI
        DOCKER_CLI = 'C:\\ProgramData\\DockerCLI\\docker.exe'

        // Docker Compose plugin
        COMPOSE_CLI = 'C:\\ProgramData\\DockerCLI\\cli-plugins\\docker-compose.exe'

        // Docker Desktop Linux engine
        DOCKER_HOST = 'npipe:////./pipe/dockerDesktopLinuxEngine'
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

                    echo Environment check completed successfully.
                '''
            }
        }

        // 3. Diagnose Docker access
        stage('Docker Access Diagnostic') {
            steps {
                bat '''
                    echo ===== JENKINS ACCOUNT =====
                    whoami

                    echo ===== USER PROFILE =====
                    echo %USERPROFILE%

                    echo ===== DOCKER CLIENT =====
                    "%DOCKER_CLI%" --version

                    echo ===== DOCKER ENGINE CONNECTION =====
                    "%DOCKER_CLI%" --host "%DOCKER_HOST%" version

                    echo ===== DOCKER ENGINE INFORMATION =====
                    "%DOCKER_CLI%" --host "%DOCKER_HOST%" info

                    echo ===== DOCKER COMPOSE =====
                    "%COMPOSE_CLI%" version

                    echo ===== DOCKER ACCESS VERIFIED =====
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

        // 9. Backend Docker image build
        stage('Backend Docker Build') {
            steps {
                bat '''
                    "%DOCKER_CLI%" --host "%DOCKER_HOST%" build ^
                    -t %BACKEND_IMAGE%:%BUILD_NUMBER% ^
                    -f backend/Dockerfile backend
                '''
            }
        }

        // 10. Frontend Docker image build
        stage('Frontend Docker Build') {
            steps {
                bat '''
                    "%DOCKER_CLI%" --host "%DOCKER_HOST%" build ^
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

                    "%DOCKER_CLI%" --host "%DOCKER_HOST%" images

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
