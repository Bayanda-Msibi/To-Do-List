To-Do List Application

A full-stack To-Do List application built with modern web technologies, featuring a React frontend, ASP.NET Core backend, and SQL Server database. The application is fully containerized with Docker for easy deployment and development.

🚀 Features

✅ Create, read, update, and delete todo items
✅ Mark tasks as complete/incomplete
✅ Responsive modern UI with Tailwind CSS
✅ RESTful API backend
✅ Entity Framework Core with SQL Server
✅ Fully containerized with Docker
✅ API documentation with Swagger/OpenAPI
✅ Database migrations support
✅ Production-ready configuration

Tech Stack
Frontend:

React 19.1.1
Vite (Build tool)
Tailwind CSS 4.1.17
Axios (HTTP client)
Framer Motion (Animations)
Lucide React (Icons)

Backend:

.NET 9.0
ASP.NET Core Web API
Entity Framework Core 9.0.10
SQL Server
Swagger/OpenAPI

DevOps:

Docker & Docker Compose
Nginx (Frontend web server)
Multi-stage Docker builds

📋 Prerequisites
Before running this application, ensure you have the following installed:

Docker (v20.10 or higher)
Docker Compose (v2.0 or higher)

OR for local development without Docker:

.NET SDK 9.0
Node.js 18+ and npm
SQL Server (or SQL Server Express)

Docker Compose Services
The application consists of three services:

Frontend (Port 3000)

React application served by Nginx
Depends on backend service


Backend (Port 5000)

ASP.NET Core Web API
Depends on SQL Server service


SQL Server (Port 1433)

Microsoft SQL Server 2022
Persistent volume for data storage

🚢 Deployment
Production Considerations

Update connection strings: Replace development connection strings with production values
Secure sensitive data: Use environment variables or Azure Key Vault for secrets
Enable HTTPS: Configure SSL/TLS certificates
Set ASPNETCORE_ENVIRONMENT: Change to Production
Configure CORS: Update CORS policy for your domain
Database backup: Implement regular backup strategy
Monitoring: Add application monitoring and logging

Deploying to Azure
This application can be easily deployed to Azure using:

Azure App Service (for backend)
Azure Static Web Apps (for frontend)
Azure SQL Database (for database)

Or use Azure Container Instances/AKS for containerized deployment.
🔒 Security Notes
⚠️ Important Security Reminders:

The appsettings.json file contains sensitive information (database credentials). Never commit real credentials to version control.
Update the default SQL Server password (@Bayanda1) before deploying to production.
Use environment variables or Azure Key Vault for storing secrets in production.
Enable HTTPS in production environments.
Implement proper authentication and authorization as needed.

🐛 Troubleshooting
Database Connection Issues
If the backend can't connect to the database:

Ensure SQL Server container is running: docker ps
Check SQL Server logs: docker logs demoapp-sqlserver
Verify connection string in appsettings.json
The backend retries 12 times with 5-second delays on startup

Port Conflicts
If ports 3000, 5000, or 1433 are already in use:

Stop conflicting services
Or modify ports in docker-compose.yaml

📹VIDEO


https://github.com/user-attachments/assets/4fcd5e20-5f64-4915-8e79-b777a0b40cac

