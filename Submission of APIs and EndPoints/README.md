# Assignment 10 — AJAX, Fetch, Axios, and JSON Server

Each question has its own folder with index.html, app.js, and a separate db.json. Each database has at least five sample records. Every example uses only its matching question's API port and data file.

## Start the six API instances

From this project folder, open six VS Code terminals. Run one command in each terminal and leave each server running:

    npx json-server@0.17.4 --watch Q1/db.json --port 3001
    npx json-server@0.17.4 --watch Q2/db.json --port 3002
    npx json-server@0.17.4 --watch Q3/db.json --port 3003
    npx json-server@0.17.4 --watch Q4/db.json --port 3004
    npx json-server@0.17.4 --watch Q5/db.json --port 3005
    npx json-server@0.17.4 --watch Q6/db.json --port 3006

Open index.html with VS Code Live Server (or another local static server) and select a question. jQuery and Axios pages also load their libraries from CDNs, so internet access is needed.

### API resources by question

- Q1: http://localhost:3001/products
- Q2: http://localhost:3002/employees
- Q3: http://localhost:3003/tasks
- Q4: http://localhost:3004/users, /orders, and /products
- Q5: http://localhost:3005/timetable
- Q6: http://localhost:3006/users

The Q6 seed data includes maya@example.com for trying the duplicate-email message. The Q4 dashboard reports partial counts and shows the required warning if one collection cannot be reached.

