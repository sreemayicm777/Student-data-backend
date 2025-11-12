# Student Details API (Node.js + Express, MVC)

A clean and simple **Node.js + Express** API that reads student details from a JSON file and returns a specific student’s data based on a query parameter.

This project follows the **MVC architecture** and includes proper error handling, `.env` configuration, and clean code structure — ideal for small backend assignments or demos.

---

## Features

✅ Built with Express Framework  
✅ MVC folder structure  
✅ Reads data from `students.json`  
✅ Supports query parameter `?name=StudentName`  
✅ Handles errors gracefully (400, 404, 500)  
✅ Uses `.env` for environment variables  
✅ Uses modern async/await file reading  

---

##  Project Structure

student-api/
│
├── controllers/
│ └── studentController.js # Handles logic for reading and responding with student data
│
├── routes/
│ └── studentRoutes.js # Defines the /read-file route
│
├── models/
│ └── students.json # Static data source for students
│
├── .env # Stores environment variables (like PORT)
├── .gitignore # Ignores node_modules and .env
├── server.js # Entry point - starts the Express server
├── package.json
└── README.md


---

##  Installation & Setup

1. **Clone or download** this repository.  
2. Open the project in a terminal.  
3. Install dependencies:
   ```bash
   npm install
Create a .env file in the root directory and specify the port:

env
PORT=3000
Start the server:

node server.js
The server will run on:

http://localhost:3000
 API Endpoint
GET /read-file?name=<student_name>
✅ Success Example:
pgsql
Copy code
GET http://localhost:3000/read-file?name=John
Response:

json
{
  "message": "Student found successfully",
  "student": {
    "name": "John",
    "age": 20,
    "grade": "A",
    "total_marks": 450
  }
}
 Error Responses
Status	Description
400	Missing query parameter name
404	Student not found
500	Unable to read or access students.json

 Example students.json
json
[
  { "name": "John", "age": 20, "grade": "A", "total_marks": 450 },
  { "name": "Emma", "age": 22, "grade": "B", "total_marks": 400 },
  { "name": "David", "age": 21, "grade": "A+", "total_marks": 480 }
]
 Technologies Used
Node.js

Express.js

dotenv

fs (File System) module

