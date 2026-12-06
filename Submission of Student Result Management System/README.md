# Student Result App

A beginner-friendly React CRUD app for student results. It uses React components, useState, Fetch, and JSON Server. Data is loaded only after clicking Load Students; there is no useEffect.

## Run it

1. Install Node.js and npm.
2. Open a terminal in this project folder.
3. Run npm install.
4. Run npm run dev.
5. Open the local React URL shown in the terminal (usually http://localhost:3000).

The React app runs on port 3000. JSON Server runs on port 3001 and reads the students collection from db.json.

## Features

- Load Students fetches records from JSON Server.
- Add Student opens the shared student form.
- Edit opens that form with the selected record filled in.
- Delete removes the record from JSON Server.
- View Details opens a read-only student result view.
- After a create, edit, or delete, the app shows an alert and leaves the displayed list unchanged. Click Load Students to fetch the current data again.

## Project structure

- src/components/ contains StudentList, StudentForm, and StudentDetails.
- src/services/studentService.js contains the Fetch API methods.
- src/App.jsx manages screen and list state.
- src/index.js starts the React app.
- public/index.html is the static page shell.
- db.json is the JSON Server database.
