pipeline {
    agent any

    tools {
        nodejs 'node'
    }

    stages {
        stage('Checkout Code') {
            steps {
                echo 'Checking out project from source control'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies'
                sh 'npm install'
            }
        }

        stage('Run Unit Tests') {
            steps {
                echo 'Running unit tests'
                sh 'npm run test:unit'
            }
        }

        stage('Run Integration Tests') {
            steps {
                echo 'Running integration tests'
                sh 'npm run test:integration'
            }
        }

        stage('Generate Reports') {
            steps {
                echo 'Creating test reports'
                sh 'npm run test:report'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully'
        }
        failure {
            echo 'Pipeline failed. Please check console output.'
        }
        always {
            archiveArtifacts artifacts: 'mochawesome-report/**/*', fingerprint: true, allowEmptyArchive: true
        }
    }
}
