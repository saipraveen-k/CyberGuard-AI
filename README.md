# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/942047a9-f103-4d9b-a85a-a7509471e0b6

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/942047a9-f103-4d9b-a85a-a7509471e0b6) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/942047a9-f103-4d9b-a85a-a7509471e0b6) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)


# Live Grid View — Local MySQL (XAMPP) Setup

This file explains how to point the project to a local XAMPP MySQL server and how to verify the connection.

## Prerequisites
- XAMPP installed (Windows) — start Apache and MySQL from XAMPP Control Panel.
- Project cloned to: c:\Users\saipr\AppData\Local\Programs\Python\Python310\live-grid-view
- Node.js + npm installed (if backend is Node). Or Python + pip (if backend is Python). Or PHP if using PHP backend.

## Steps

1. Start XAMPP
- Open XAMPP Control Panel and click Start for Apache and MySQL.

2. Create database
- Open http://localhost/phpmyadmin
- Create a database (example name): `live_grid_db`
- Optionally create a user and grant privileges, or use `root` with no password for local dev.

3. Add .env (project root)
Create a file named `.env` in the project root with these variables (adjust as needed):

```env
# filepath: c:\Users\saipr\AppData\Local\Programs\Python\Python310\live-grid-view\.env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=live_grid_db
API_URL=http://localhost:8000
```

4. Backend connection examples
- Node (mysql2 + dotenv)
  - Example file: server/config/db.js
  - Make sure to install: `npm install mysql2 dotenv`

```javascript
// filepath: c:\Users\saipr\AppData\Local\Programs\Python\Python310\live-grid-view\server\config\db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'live_grid_db',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
```

- Python (SQLAlchemy + pymysql)
  - Install: `pip install sqlalchemy pymysql python-dotenv`
  - Example file: server/db.py

```python
# filepath: c:\Users\saipr\AppData\Local\Programs\Python\Python310\live-grid-view\server\db.py
import os
from sqlalchemy import create_engine

DB_USER = os.getenv('DB_USER', 'root')
DB_PASS = os.getenv('DB_PASS', '')
DB_HOST = os.getenv('DB_HOST', '127.0.0.1')
DB_PORT = os.getenv('DB_PORT', '3306')
DB_NAME = os.getenv('DB_NAME', 'live_grid_db')

DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
engine = create_engine(DATABASE_URL, pool_pre_ping=True)
```

- PHP (XAMPP)
  - Example file: server/config.php

```php
// filepath: c:\Users\saipr\AppData\Local\Programs\Python\Python310\live-grid-view\server\config.php
<?php
$DB_HOST = '127.0.0.1';
$DB_USER = 'root';
$DB_PASS = '';
$DB_NAME = 'live_grid_db';

$mysqli = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
if ($mysqli->connect_error) {
    die("Connection failed: " . $mysqli->connect_error);
}
?>
```

5. Install & start backend
- Node:
  - Install deps: `npm install`
  - Start dev server: `npm run dev` or your backend start command
- Python:
  - Install deps: `pip install -r requirements.txt`
  - Start server (example): `uvicorn server.main:app --reload`
- PHP:
  - Place PHP files under XAMPP htdocs or configure your backend accordingly, then access via Apache.

6. Verify connection
- Check backend logs for successful DB connection.
- Add a quick test route that runs `SELECT 1` or use phpMyAdmin to confirm the DB is accessible.
- Example (curl): `curl http://localhost:8000/health` (adjust port/path to your backend)

## Troubleshooting
- "Access denied": verify DB user/password and host (use 127.0.0.1).
- "Can't connect to MySQL server": ensure MySQL is running in XAMPP and port 3306 is free.
- After changing `.env`, restart the backend so env vars are reloaded.

## Notes
- For local development it's common to use `root` with an empty password, but create a dedicated DB user for anything more than local testing.
- Keep `.env` out of version control (add to .gitignore).

# AI Threat Prediction Integration

## Overview

- Added AI Threat Prediction feature in `src/pages/ThreatAnalytics.tsx`.
- Form inputs: IP Address, Packet Size, Protocol (TCP, UDP, ICMP).
- Submits data to FastAPI backend `/predict` endpoint.
- Backend uses IsolationForest model for threat scoring.
- Displays threat score and label dynamically in a card.
- Handles loading and error states for better UX.

## Backend

- FastAPI server in `ai_server.py` exposes `/predict` POST endpoint.
- Model loaded from `model.pkl`.
- Input validation and preprocessing included.

## Running the Project

1. Start FastAPI backend:
   ```
   python ai_server.py
   ```
2. Start frontend dev server:
   ```
   npm run dev
   ```
3. Access frontend at `http://localhost:8081` (or port shown).
4. Navigate to Threat Analytics page to use AI Threat Prediction.

## Testing

- Use the form on Threat Analytics page to test predictions.
- Backend can be tested with `test_predict.py`.


...existing code...