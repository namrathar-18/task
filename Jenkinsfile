pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Install') {
            steps {
                sh 'npm ci'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t task-app:${BUILD_NUMBER} -t task-app:latest .'
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f task-app || true
                    docker run -d --name task-app -p 3000:3000 task-app:latest
                    sleep 5
                    curl -f http://localhost:3000/health
                '''
            }
        }
    }

    post {
        success { echo 'Pipeline succeeded - app deployed on port 3000' }
        failure { echo 'Pipeline failed' }
    }
}
