## 📘 Library Shelf Token Management System

A simple Node.js–based backend application to manage **bag shelves in a library** using a **token-based system**.
Each student can request a shelf to store their bag and will receive a unique token to retrieve it later.

The project uses an **in-memory data structure** for shelf allocation (no external database required) and includes basic **user authentication** using Passport.js.

---

### 🚀 Features

* 🔐 User registration and login (via Passport Local Strategy)
* 🪣 Shelf assignment and token generation
* 🎟️ Bag retrieval using shelf ID and token validation
* 🧠 In-memory shelf management with real-time allocation/deallocation
* ⚙️ Admin/config page to view users and system status
* 💬 Flash messages for success/error feedback
* 🪄 Simple EJS-based frontend templates

---

### 🧩 Tech Stack

* **Backend:** Node.js, Express.js
* **Templating Engine:** EJS + EJS-Mate
* **Authentication:** Passport.js (Local Strategy)
* **Session & Flash Messages:** express-session, connect-flash
* **Styling:** CSS (custom)

---

### 📁 Folder Structure

```
backend/
├── app.js
├── package.json
├── package-lock.json
├── public/
│   ├── css/
│   │   ├── style.css
│   │   └── user.css
│   └── ...
├── views/
│   ├── layouts/
│   │   └── boilerplate.ejs
│   ├── templates/
│   │   ├── shelf.ejs
│   │   ├── assign.ejs
│   │   ├── retrieve.ejs
│   │   ├── status.ejs
│   │   ├── config.ejs
│   │   └── user/
│   │       ├── register.ejs
│   │       └── login.ejs
└── ...
```

---

### ⚙️ Installation & Setup (Local)

Follow the steps below to run the project locally.

#### 1️⃣ Clone the Repository

```bash
git clone https://github.com/manan-vala/swc-library-management.git
cd swc-library-management
```

#### 2️⃣ Install Dependencies

Make sure you have **Node.js (v16 or later)** installed.

```bash
npm install
```

#### 3️⃣ Start the Server

```bash
node app.js
```

Server should start on [http://localhost:3000](http://localhost:3000)

---

### 🔑 Default Login Credentials

A sample default user is available for testing:

```
Username: manan
Password: manan@123
```

You can also register new users from the **Register** page.

---

### 🧠 How It Works

1. **Shelf Assignment**

   * A logged-in user requests a shelf.
   * System assigns the first available shelf and generates a random token.
   * Token + shelf ID are displayed to the user.
   * Shelf becomes “occupied” in the in-memory data.

2. **Bag Retrieval**

   * User provides their shelf ID and token.
   * System verifies the match.
   * If valid, shelf becomes “available” again for other users.

3. **Status Page**

   * `/shelf/status` shows all currently occupied shelf IDs.

---

### 📜 Available Routes

| Method |             Route | Description                           | Auth Required |
| :----: | ----------------: | ------------------------------------- | :-----------: |
|   GET  |               `/` | Redirects to `/shelf`                 |       No      |
|   GET  |          `/shelf` | Shelf main page                       |    Optional   |
|  POST  |   `/shelf/assign` | Assigns a shelf and generates a token |      Yes      |
|   GET  | `/shelf/retrieve` | Form to retrieve bag                  |      Yes      |
|   PUT  |          `/shelf` | Validates token and frees shelf       |      Yes      |
|   GET  |   `/shelf/status` | Displays occupied shelves             |       No      |
|   GET  |     `/user/login` | Login page                            |       No      |
|  POST  |     `/auth/login` | Handles login                         |       No      |
|   GET  |  `/user/register` | Register page                         |       No      |
|  POST  |  `/auth/register` | Handles registration                  |       No      |
| DELETE |    `/auth/logout` | Logs out the current user             |      Yes      |
|   GET  |         `/config` | Displays current users (debug page)   |       No      |

---

### 🧰 Developer Notes

* All shelf and token data is stored **in-memory**, so restarting the server resets all allocations.
* The project can be extended by connecting a persistent database (e.g., MongoDB, PostgreSQL).
* You can increase or decrease shelf count using the `SHELVES` environment variable.
* For production, use secure session secrets and HTTPS.

---

### 👨‍💻 Author

**Manan Vala**