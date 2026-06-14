import React, { useState } from "react";
import Editor from "@monaco-editor/react";

function App() {
  const [files, setFiles] = useState({
    "main.js": "console.log('Hello World');",
    "main.py": "print('Hello World')",
  });

  const [activeFile, setActiveFile] = useState("main.js");
  const [language, setLanguage] = useState("javascript");
  const [output, setOutput] = useState("⚡ Output will appear here...");
  const [darkMode, setDarkMode] = useState(true);
  const [loading, setLoading] = useState(false);

  // ✅ FIXED API URL
  const API = "http://localhost:8000/run";

  /* RUN CODE */
  const runCode = async () => {
    setLoading(true);
    setOutput("⏳ Running...");

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: language,        // ✅ FIXED
          code: files[activeFile],
        }),
      });

      const data = await res.json();
      setOutput(data.output || "No output");
    } catch (err) {
      console.error(err);
      setOutput("❌ Server not reachable");
    }

    setLoading(false);
  };

  /* AI FIX (same backend endpoint) */
  const fixAI = async () => {
    setLoading(true);
    setOutput("🤖 Fixing code...");

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language: language,
          code: `Fix this ${language} code:\n${files[activeFile]}`,
        }),
      });

      const data = await res.json();

      setFiles((prev) => ({
        ...prev,
        [activeFile]: data.output,
      }));

      setOutput("✅ Code updated");
    } catch (err) {
      console.error(err);
      setOutput("❌ AI error");
    }

    setLoading(false);
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: darkMode ? "#0d1117" : "#f5f5f5",
      color: darkMode ? "#fff" : "#000",
      fontFamily: "Segoe UI",
    }}>

      {/* SIDEBAR */}
      <div style={{
        width: "240px",
        background: darkMode ? "#161b22" : "#fff",
        padding: "15px",
        borderRight: "1px solid #30363d",
      }}>
        <h2>📁 Files</h2>

        {Object.keys(files).map((file) => (
          <div
            key={file}
            onClick={() => {
              setActiveFile(file);
              setLanguage(file.endsWith(".py") ? "python" : "javascript");
            }}
            style={{
              padding: "8px",
              margin: "6px 0",
              cursor: "pointer",
              borderRadius: "6px",
              background: activeFile === file ? "#238636" : "transparent",
            }}
          >
            📄 {file}
          </div>
        ))}
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

        {/* TOP BAR */}
        <div style={{
          display: "flex",
          gap: "10px",
          padding: "10px",
          background: darkMode ? "#161b22" : "#ddd",
        }}>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
          </select>

          <button onClick={runCode} style={btnStyle}>▶ Run</button>
          <button onClick={fixAI} style={btnStyle}>🤖 AI Fix</button>

          <button onClick={() => setDarkMode(!darkMode)} style={btnStyle}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          {loading && <span>⏳</span>}
        </div>

        {/* EDITOR */}
        <Editor
          height="70%"
          theme={darkMode ? "vs-dark" : "light"}
          language={language}
          value={files[activeFile]}
          onChange={(value) =>
            setFiles((prev) => ({
              ...prev,
              [activeFile]: value || "",
            }))
          }
        />

        {/* OUTPUT */}
        <div style={{
          height: "30%",
          background: "#000",
          color: "#00ff9c",
          padding: "10px",
          fontFamily: "monospace",
        }}>
          {output}
        </div>

      </div>
    </div>
  );
}

const btnStyle = {
  padding: "6px 12px",
  border: "none",
  background: "#238636",
  color: "#fff",
  borderRadius: "5px",
  cursor: "pointer",
};

export default App;
