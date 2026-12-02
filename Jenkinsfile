
pipeline {
    agent { docker { reuseContainer true } }

    options {
        timestamps()
        disableConcurrentBuilds()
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

        // 1. Get source code from configured GitHub repository
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        // 2. Verify development environment
        stage('Environment Check') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'docker --version'
                bat 'docker compose version'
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

        // 6. Build Next.js application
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
                    bat 'node --check server.js'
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
            echo 'Frontend and backend validation passed.'
            echo 'Docker images built successfully.'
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
