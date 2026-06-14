package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"os/exec"

	"github.com/gorilla/mux"
)

type CodeRequest struct {
	Language string `json:"language"`
	Code     string `json:"code"`
}

type Response struct {
	Output string `json:"output"`
}

func runCode(w http.ResponseWriter, r *http.Request) {

	// ✅ CORS FIX
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	// preflight request
	if r.Method == "OPTIONS" {
		return
	}

	var req CodeRequest

	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		json.NewEncoder(w).Encode(Response{Output: "Invalid JSON ❌"})
		return
	}

	var cmd *exec.Cmd
	var fileName string

	// 🟡 JavaScript
	if req.Language == "javascript" {
		fileName = "temp.js"
		_ = os.WriteFile(fileName, []byte(req.Code), 0644)
		cmd = exec.Command("node", fileName)
	}

	// 🟢 Python
	if req.Language == "python" {
		fileName = "temp.py"
		_ = os.WriteFile(fileName, []byte(req.Code), 0644)
		cmd = exec.Command("python", fileName)
	}

	// ❌ Unsupported
	if cmd == nil {
		json.NewEncoder(w).Encode(Response{Output: "Unsupported language ❌"})
		return
	}

	output, err := cmd.CombinedOutput()

	_ = os.Remove(fileName)

	if err != nil {
		json.NewEncoder(w).Encode(Response{
			Output: string(output) + "\nError: " + err.Error(),
		})
		return
	}

	json.NewEncoder(w).Encode(Response{
		Output: string(output),
	})
}

func main() {
	r := mux.NewRouter()

	// ✅ FIXED ROUTE
	r.HandleFunc("/run", runCode).Methods("POST", "OPTIONS")

	r.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "API is running 🚀")
	})

	fmt.Println("🚀 Server running on http://localhost:8000")
	http.ListenAndServe(":8000", r)
}