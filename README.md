# AI-Based Fall Detection System (IoT + MERN)

An integrated **IoT solution** designed to detect falls in real-time using an **ESP32 microcontroller** and **Motion Sensors**.  
The system captures movement data, processes it using an algorithm, and sends alerts to a **React-based Web Dashboard** supported by a **Node.js** backend.

<!-- REPLACE WITH A PHOTO OF YOUR HARDWARE SETUP OR DASHBOARD -->
<img width="1500" height="1125" alt="IoT Fall Detection System" src="https://github.com/user-attachments/assets/PLACEHOLDER_IMAGE_LINK" />

---

## 🚀 Features
- 📉 **Real-time Fall Detection**: Detects sudden changes in orientation and acceleration.
- 📡 **IoT Connectivity**: ESP32 transmits sensor data to the cloud via Wi-Fi.
- 💻 **Live Web Dashboard**: Visualizes status and alerts using **Vite + React**.
- 💾 **Data Logging**: Stores event history in **MongoDB**.
- 🔋 **Portable Design**: Powered by batteries with a Type-C charging module.

---

## 🛠 Tech Stack

| Layer | Technology |
|--------|-------------|
| **Hardware** | ESP32, Accelerometer & Gyroscope (e.g., MPU6050), Li-ion Batteries, Type-C Charging Module |
| **Frontend** | React (Vite), Tailwind CSS, Axios |
| **Backend** | Node.js, Express.js, MongoDB (Mongoose) |
| **Communication** | REST API / HTTP Requests (ESP32 to Server) |

---

## 📦 Setup Guide

### 1. Clone Repository
```bash
git clone https://github.com/Gihandev/AI-Based-Fall-detection-System-internet-of-things-.git
```
### 2. Backend Setup
```bash
cd backend
npm install
```
### 3. Run the Server
```bash
npm start
```
### 4. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```

## Hardware Setup (ESP32)
- Open the firmware code (usually .ino or C++) in Arduino IDE or PlatformIO.
- Connect the ESP32 to your computer via USB.
- Update the WiFi SSID and Password in the code.
- Set the API_URL to your local computer's IP address (e.g., http://192.168.1.X:5000/api/data).
- Upload the code to the ESP32.

## 🎥 Demo
Repo Link - https://github.com/Gihandev/AI-Based-Fall-detection-System-internet-of-things-

## ⚠️ Notes & Trade-offs
- Calibration: The fall detection threshold is set in the ESP32 code; it may need adjustment based on sensor sensitivity.
- Network: The ESP32 and the Backend server must be on the same network (unless deployed to a public cloud).
- Power: Ensure batteries are charged via the Type-C module for standalone operation.

## 👨‍💻 Author

Gihan Serasinghe

- Portfolio: https://gihandev.vercel.app/
- GitHub: https://github.com/Gihandev


If you like this project, please give it a ⭐!
