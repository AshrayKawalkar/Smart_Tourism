# 🗺️ Smart Tourism AI

An intelligent travel planning platform that generates personalized trip itineraries using AI. Built with a React.js frontend and Spring Boot backend, this project helps users plan trips efficiently with secure authentication and AI-powered recommendations.

---

## 📌 Project Overview

This application allows users to:

* ✈️ Generate AI-based travel itineraries instantly  
* 🧠 Get personalized plans based on location, budget, and interests  
* 📊 View and manage their trip history  
* ⚛️ Interact through a modern React.js interface  
* 🔐 Securely access APIs using JWT authentication  

---

## 🎯 Features

* 🤖 AI-powered travel itinerary generation  
* 🔒 Secure authentication using JWT  
* 🧳 User-specific trip history (data isolation)  
* ⚛️ Responsive React.js frontend  
* ⚡ Real-time API communication  
* 🧩 Clean and scalable full-stack architecture  
* 📍 Personalized travel planning experience  

---

## 🛠️ Tech Stack

* **Language:** Java, JavaScript  
* **Frontend:** React.js (Vite)  
* **Backend:** Spring Boot  
* **Security:** Spring Security + JWT  
* **Database:** PostgreSQL  
* **API Integration:** Gemini AI API  
* **Build Tool:** Maven  
* **API Testing:** Postman  

---

## 🏗️ Project Structure

src/main/java/...

* controller → Handles API requests  
* service → Business logic & AI integration  
* repository → Database operations  
* model → Entity classes  
* security → JWT & authentication  

frontend/ (React App)

* pages → Application pages (Login, Dashboard, Plan Trip, History)  
* components → Reusable UI components  
* services → API calls  

---

## 🏗️ Architecture

React Frontend  
      ↓  
Spring Boot Backend  
      ↓  
JWT Authentication  
      ↓  
Gemini AI API  
      ↓  
PostgreSQL Database  

---

## 🔗 API Design

The application follows REST API principles:

* POST → Register user  
* POST → Login user  
* POST → Generate travel plan  
* GET  → Fetch user trip history  

---

## ⚙️ Setup and Installation

### 1️⃣ Clone the Repository

git clone https://github.com/your-username/Smart_Tourism.git  

---

### 2️⃣ Navigate to the Project

cd Smart_Tourism  

---

### 3️⃣ Configure Environment Variables

Backend (`application.properties`):

* spring.datasource.url=jdbc:postgresql://localhost:5432/SmartTourism  
* spring.datasource.username=postgres  
* spring.datasource.password=your_password  
* gemini.api.key=your_api_key  
* gemini.api.url=your_api_url  



---

### 4️⃣ Run the Backend

mvn spring-boot:run  

---

### 5️⃣ Run the Frontend

cd frontend  
npm install  
npm run dev  

---

## 🔑 Usage

* Register a new user  
* Login to receive JWT token  
* Generate travel plans using AI  
* View your personal trip history  
* Access secured APIs using token  

---

## 🔐 Security

* JWT-based authentication and authorization  
* Passwords encrypted before storing  
* User data isolation (each user sees only their data)  
* Secure API communication  

---

## 🚀 Future Improvements

* 🗺️ Google Maps integration  
* 🏨 Hotel & flight booking system  
* 🧠 AI chatbot for travel assistance  
* 📱 Mobile app version  
* 🌍 Multi-language support  

---

## 👨‍💻 Author

**Ashray Kawalkar**  
GitHub: https://github.com/AshrayKawalkar  

---

## ⭐ Support

If you find this project useful, give it a ⭐ on GitHub!
