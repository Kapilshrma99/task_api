Task API – Node.js Express (Fresher Assignment)

This project is a simple and clean REST API built using Node.js, Express, and MongoDB.
It demonstrates API structure, CRUD operations, validation, and modular backend architecture 

 Features

Modular folder structure (Controller, Routes, Models, Middleware, Validators)

Clean and scalable API architecture

MongoDB and Mongoose integration

Input validation

Error handling structure

Environment variable configuration

Easy to extend for real-world use

 Tech Stack

Node.js

Express.js

MongoDB / Mongoose

Nodemon (for development)

Zod / custom validators (if used)

 Folder Structure
task_api/
│── controller/
│── models/
│── routes/
│── middleware/
│── validators/
│── utils/
│── config/
│── .env.sample
│── .gitignore
│── package.json
│── server.js (or index.js)


This structure follows industry standards and helps maintain clean, scalable code.

 Installation & Setup
1. Clone the repository
git clone https://github.com/Kapilshrma99/task_api.git
cd task_api

2. Install dependencies
npm install

3. Create an .env file

Use the .env.sample as reference:

PORT=5000
MONGO_URI=your_mongodb_connection_string

4. Start the server
node index.js