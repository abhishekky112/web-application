# Appointment Booking Web Application

This is a full-stack **Online Appointment Management Portal (Mini Version)** built using:

- **React.js + DaisyUI** (Frontend)
- **Express.js** (Backend)
- **SQLite** (Database)

It allows users to view available doctors and book appointments in a simple and responsive interface.

---

## 📑 Table of Contents

- [Features](#features)  
- [Technologies Used](#technologies-used)  
- [Project Structure](#project-structure)  
- [Architectural Overview](#architectural-overview)  
- [System Architecture Diagram](#system-architecture-diagram)  
- [Frontend Architecture](#frontend-architecture)  
- [Backend Architecture](#backend-architecture)  
- [Database Schema](#database-schema)  
- [ER Diagram](#er-diagram)  
- [API Endpoints](#api-endpoints)  
- [Setup Instructions](#setup-instructions)  
  - [Prerequisites](#prerequisites)  
  - [Backend Setup](#backend-setup)  
  - [Frontend Setup](#frontend-setup)  
- [Deployment Notes](#deployment-notes)  
- [Future Enhancements](#future-enhancements)  
- [Sequence Diagram](#sequence-diagram)  

---

## ⭐ Features

- View doctor list  
- Book appointments  
- Simple and clean UI  
- Fully responsive  
- SQLite local database storage  
- Easy to deploy and run  

---

## 🛠️ Technologies Used

### **Frontend**
- React.js  
- Vite  
- DaisyUI (Tailwind components)

### **Backend**
- Node.js  
- Express.js  
- SQLite3 (Lightweight DB)

---

## 📁 Project Structure

```
appointment-portal/
│
├── backend/
│   ├── server.js
│   ├── database.js
│   ├── models/
│   │   └── appointmentsModel.js
│   └── routes/
│       └── appointments.js
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── pages/
        │   ├── Home.jsx
        │   └── BookAppointment.jsx
        └── components/
            ├── DoctorList.jsx
            └── AppointmentForm.jsx
```

---

## 🏗️ Architectural Overview

This project uses a **client–server** architecture:

- Frontend sends HTTP requests  
- Backend handles business logic  
- SQLite stores appointment records  

---

## 🖥️ System Architecture Diagram

```mermaid
graph TD
    A[Client Browser] --> B[Frontend - React]
    B --> C[Backend - Express.js]
    C --> D[(SQLite Database)]

    subgraph Frontend
        B1(Pages)
        B2(Components)
        B --> B1
        B --> B2
    end

    subgraph Backend
        C1(server.js)
        C2(database.js)
        C3(routes/)
        C4(models/)
        C --> C1
        C --> C2
        C --> C3
        C --> C4
    end

    subgraph Database
        D1(appointments table)
        D --> D1
    end
```

---

## 🧩 Frontend Architecture

### Pages
- **Home.jsx** → Shows list of doctors  
- **BookAppointment.jsx** → Appointment form page  

### Components
- **DoctorList.jsx**  
- **AppointmentForm.jsx**

Responsibilities:
- UI rendering  
- Form validation  
- API calls to backend  
- Navigation  

---

## 🛠️ Backend Architecture

Backend uses Express.js + SQLite.

### Files
| File | Purpose |
|------|---------|
| `server.js` | Starts Express server |
| `database.js` | SQLite connection |
| `appointmentsModel.js` | SQL queries |
| `appointments.js` | API routes |

---

## 🗄️ Database Schema

SQLite database file: `appointments.db`

### **appointments Table**

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary Key |
| patientName | TEXT | Name of patient |
| doctor | TEXT | Doctor selected |
| date | TEXT | Appointment date |
| time | TEXT | Appointment time |

---

## 📘 ER Diagram

```mermaid
erDiagram
    APPOINTMENTS {
        INTEGER id PK
        TEXT patientName
        TEXT doctor
        TEXT date
        TEXT time
    }
```

---

## 📡 API Endpoints

### **POST /appointments**
Create a new appointment.

#### Request
```json
{
  "patientName": "Riya Sharma",
  "doctor": "Dr. Amit Kumar",
  "date": "2025-01-10",
  "time": "10:30"
}
```

#### Response
```json
{
  "message": "Appointment booked successfully"
}
```

---

## 🚀 Setup Instructions

### 🔧 Prerequisites
- Node.js  
- npm  
- SQLite (bundled automatically)

---

## ⚙️ Backend Setup

```
cd backend
npm install
node server.js
```

Server runs at:
```
http://localhost:5000
```

---

## 🎨 Frontend Setup

```
cd frontend
npm install
npm run dev
```

App runs at:
```
http://localhost:5173
```

---

## 🌍 Deployment Notes

### Frontend
```
npm run build
```
Deploy `/dist` folder to:
- Netlify  
- Vercel  
- GitHub Pages  

### Backend
Deploy to:
- Render  
- Railway  

---

## 🔮 Future Enhancements

- Cancel or update appointment  
- Admin dashboard  
- Doctor login  
- Email/SMS notifications  
- Payments integration  
- Search/filter doctors  

---

## 🧵 Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant SQLite

    User->>Frontend: Open Appointment Page
    Frontend->>Frontend: Render AppointmentForm
    User->>Frontend: Submit Form
    Frontend->>Backend: POST /appointments
    Backend->>SQLite: INSERT appointment
    SQLite-->>Backend: Success
    Backend-->>Frontend: Appointment booked
    Frontend-->>User: Show success message
```

---

