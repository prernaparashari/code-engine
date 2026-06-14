# 🚀 Code Engine - Online Code Editor & Mini IDE

**Code Engine** is a lightweight, full-stack online code editor built to allow users to write and execute JavaScript and Python code directly in the browser. Users can select their preferred programming language, manage files in a virtual workspace, and view real-time outputs through an integrated live console.

---

## ⚙️ How the Project Works (Execution Workflow)

When a user writes code inside the panel and clicks the **"▶ Run"** button, the system executes the following step-by-step process under the hood:

1. **Frontend Capture:** The user's source code is captured as a raw text string inside the React application's core component state.
2. **API Dispatch:** React sends an asynchronous HTTP POST request to the backend Go server, transmitting a JSON payload containing the source code string and the selected language identifier (`javascript` or `python`).
3. **Go Routing Layer:** The backend Go server intercepts the incoming request, parses the JSON payload, and forwards the data to the dedicated execution sub-module (`backend/executor`).
4. **Environment Execution:**
   * **If JavaScript:** The Go engine triggers the host system's native Node.js runtime process to compile and execute the script.
   * **If Python:** The Go engine executes the script utilizing the local Python 3 interpreter environment.
5. **Response Catching:** The backend captures the standard output (`stdout`) or runtime compilation errors (`stderr`) directly from the system process, packages it back into a JSON response, and sends it back across the HTTP network channel.
6. **Live Console Display:** React receives the JSON payload and instantly updates the retro-green terminal UI box below the editor screen for real-time tracking.

---

## ✨ Features

* 📁 **File-Based Workspace:** Interactive sidebar panel to seamlessly switch between workspace files like `main.js` and `main.py`.
* 🧑‍💻 **Monaco Editor Integration:** Embedded standard web text editor providing real-time syntax highlighting and smooth workspace formatting.
* ▶️ **On-the-Fly Compilation:** Run programmatic scripts with a single click action directly over backend system environments.
* ⚡ **Live Output Console:** Custom retro-themed compiler output panel for immediate runtime diagnostics.
* 🎨 **Theme Toggle:** Dynamic layout handler switching between cohesive light and dark visual interfaces.
* 🔑 **User Authentication:** Built-in backend support for user authentication and secure token generation to manage private user spaces.
* 🤖 **AI Code Fixer (In Progress):** Standalone interface trigger ready to map language model capabilities for real-time debugging suggestions.

---

## 🛠️ Tech Stack

* **Frontend:** React.js, Monaco Editor API, Custom Responsive CSS3
* **Backend Platform:** Go (Golang), Gorilla Mux Router Layer
* **Execution Runtimes:** Node.js Environment, Python 3

---

## 🧪 How to Run & Test the Project

To start and test the full-stack system locally on your machine, follow these steps:

### 1. Start the Backend Server
Open your terminal, navigate to the backend folder, and run the Go engine:
```bash
cd backend
go run main.go

```

### 2. Start the Frontend Application

Open a second terminal window, navigate to the frontend folder, and launch the React development server:

```bash
cd frontend
npm start

```

*Note: Once both layers are active, your browser will automatically launch the interface layout for local testing.*

---

## 📂 Project Directory Architecture

```text
code-engine/
├── backend/
│   ├── config/          
│   │   └── db.js               # Database connection configuration
│   ├── controllers/     
│   │   └── authController.js   # Authentication controller handling login/signup logic
│   ├── executor/        
│   │   ├── javascript.go       # Logic to invoke system Node.js compiler
│   │   └── python.go           # Logic to invoke system Python interpreter
│   ├── handler/         
│   │   └── run.go              # HTTP handler mapping code execution requests
│   ├── middleware/      
│   │   └── authmiddleware.js   # Interceptor validating JSON Web Tokens (JWT)
│   ├── models/          
│   │   └── User.js             # User data schema structural instance
│   ├── routes/          
│   │   └── authroutes.js       # Route endpoint mappings for authentication
│   ├── utils/           
│   │   ├── file.go             # Helper utilities for temporary file storage
│   │   └── generatetoken.js    # Utility script for creating secure user sessions
│   ├── .env                    # System environment variables and private API keys
│   ├── go.mod                  # Managed Go project module requirements
│   ├── go.sum                  # Specific checksum logs for Go external packages
│   └── main.go                 # Primary entrypoint for launching backend server
│
├── frontend/
│   ├── build/                  # Production ready optimized application bundle
│   ├── public/                 # Static host templates and icon manifest setups
│   └── src/                    
│       ├── App.css             # Main styling configuration rules and layouts
│       ├── App.js              # Primary layout routing structure and application state
│       ├── index.css           # Global foundational document presentation rules
│       ├── index.js            # Standard compilation entrypoint linking to root elements
│       ├── package-lock.json   # Exact structural cache tree for current dependencies
│       └── package.json        # Main manifest documenting script setups and installations
│
└── .gitignore                  # Instructs Git version tracks to omit heavy system packages

```

---

## 🚧 Future Enhancements

* **Secure Docker Isolation:** Abstract the host execution process into temporary, non-privileged Docker container instances to prevent host script vulnerabilities.
* **AI Debugger Integration:** Hook the "AI Fix" actions array into an active LLM provider pipeline for automatic code analysis and contextual error corrections.
* **Cloud Persistence Sync:** Connect the frontend layout fully to the existing backend auth controllers to securely persist virtual workspace states across browser environments.

---

## ✍️ Author

* **Prerna Parashari**

