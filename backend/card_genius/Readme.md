# Card Genius – Backend

Card Genius is a backend service built using **Node.js**, **Express**, **Prisma**, and **MySQL**.  
It allows users to compare credit cards based on the savings they offer across categories like travel, shopping, fuel, and food.

---


Follow all the steps below to install, configure, and run the Card Genius backend from scratch.

---

## 🔧 Prerequisites

Ensure you have the following installed:

- Node.js (v16+)
- npm
- MySQL Server
- MySQL Workbench (optional)
- A code editor (VS Code recommended)

---

## 🚀 Steps to Run the Project (A–Z Complete)

### **1. Open the project folder**  
Extract or place the project folder anywhere and open it in VS Code.

### **2. Create the MySQL database**  
Start MySQL and create a database (example: `card_genius`).

### **3. Create tables & insert dummy data**  
follow set_databas_card_genius.txt to setup the db

### **4. Inside the project root, create a .env file and add:**  
DATABASE_URL="mysql://username:password@localhost:3306/card_genius"

### **5. Install project dependencies**
npm install

### **6. Pull schema from existing MySQL database**
npx prisma db pull

### **7. Generate Prisma client**
npx prisma generate

### **8. Start the application**
npm run dev
This will start server on
http://127.0.0.1:8080




