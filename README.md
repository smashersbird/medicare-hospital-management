# MediCare Hospital Management System

A learning/demo hospital management application with:
- React + Vite frontend
- Java 21 + Spring Boot REST API backend
- MySQL database
- Seeded dummy hospital, doctor, patient, appointment and billing data
- Dockerfiles and Kubernetes manifests

> This is a demo project with fictional people and records. It is not a real medical record system and is not HIPAA-certified or suitable for real patient data.

## Project structure

```text
medicare-hospital-management/
├── frontend/                 # React dashboard
├── backend/                  # Spring Boot REST API
│   ├── src/main/java/com/medicare/
│   └── src/main/resources/
├── k8s/                      # Kubernetes manifests
├── docker/                   # Optional local run helper
└── README.md
```

## Requirements
- Java 21
- Maven 3.9+
- Node.js 20+
- npm
- MySQL 8+ (or use the included Kubernetes MySQL manifest)

## 1. Run backend

Create database `medicare_db` in MySQL, or use the default local H2 profile for a quick demo.

```bash
cd backend
mvn spring-boot:run
```

Default local profile uses H2 in-memory database and seeds demo data automatically.
Backend URL: `http://localhost:8081`

To use MySQL:

**Linux/macOS**
```bash
export SPRING_PROFILES_ACTIVE=mysql
export DB_URL='jdbc:mysql://localhost:3306/medicare_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC'
export DB_USERNAME='medicare'
export DB_PASSWORD='change-me'
mvn spring-boot:run
```

**Windows PowerShell**
```powershell
$env:SPRING_PROFILES_ACTIVE="mysql"
$env:DB_URL="jdbc:mysql://localhost:3306/medicare_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="medicare"
$env:DB_PASSWORD="change-me"
mvn spring-boot:run
```

Health check: `http://localhost:8081/actuator/health`

## 2. Run frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

The Vite development server proxies `/api` requests to `http://localhost:8081`.

## 3. Main API endpoints

Base URL: `http://localhost:8081`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard` | Dashboard metrics and recent appointments |
| GET | `/api/hospital` | Demo hospital profile |
| GET | `/api/patients` | List patients |
| GET | `/api/patients/{id}` | Get patient |
| POST | `/api/patients` | Create patient |
| PUT | `/api/patients/{id}` | Update patient |
| DELETE | `/api/patients/{id}` | Delete patient |
| GET | `/api/doctors` | List doctors |
| GET | `/api/doctors/{id}` | Get doctor |
| POST | `/api/doctors` | Create doctor |
| PUT | `/api/doctors/{id}` | Update doctor |
| DELETE | `/api/doctors/{id}` | Delete doctor |
| GET | `/api/appointments` | List appointments |
| POST | `/api/appointments` | Create appointment |
| PUT | `/api/appointments/{id}` | Update appointment |
| DELETE | `/api/appointments/{id}` | Delete appointment |
| GET | `/api/billing` | List invoices |
| POST | `/api/billing` | Create invoice |
| PUT | `/api/billing/{id}` | Update invoice |
| DELETE | `/api/billing/{id}` | Delete invoice |

Example create patient:

```bash
curl -X POST http://localhost:8081/api/patients \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Ananya Rao",
    "email":"ananya.rao@example.test",
    "phone":"+91 90000 10001",
    "age":29,
    "gender":"Female",
    "bloodGroup":"O+",
    "condition":"General check-up"
  }'
```

## 4. Build

```bash
# Backend
cd backend
mvn clean package

# Frontend
cd ../frontend
npm install
npm run build
```

## 5. Docker build

```bash
docker build -t medicare-backend:1.0 ./backend
docker build -t medicare-frontend:1.0 ./frontend
```

The frontend Nginx config proxies `/api/` to the Kubernetes Service `medicare-backend:8081`.
For local Docker testing, change the upstream in `frontend/nginx.conf` to the backend container/service name used in your environment.

## 6. Kubernetes deployment

Update image names in `k8s/backend-deployment.yaml` and `k8s/frontend-deployment.yaml` to your registry before applying.

```bash
kubectl create namespace medicare
kubectl apply -f k8s/
kubectl get pods,svc -n medicare
```

The manifests include MySQL, backend and frontend. For a serious environment, use a managed database, Kubernetes Secrets or an external secret manager, persistent storage, TLS, backups, network policies, resource sizing and observability.

## Demo login
No authentication is implemented in this learning version. Do not expose this demo publicly with real patient information.

## Dummy data
All hospital, doctor and patient names, emails, phone numbers and records are fictional demo data.
