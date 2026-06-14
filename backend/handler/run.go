package handler

import (
	"encoding/json"
	"net/http"

	"code-engine/executor"
)

type CodeRequest struct {
	Code string `json:"code"`
}

func RunCode(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Only POST allowed", http.StatusMethodNotAllowed)
		return
	}

	var req CodeRequest

	err := json.NewDecoder(r.Body).Decode(&req)
	if err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Run Python code
	output, err := executor.RunPython(req.Code)
	if err != nil {
		http.Error(w, output, http.StatusInternalServerError)
		return
	}

	// Send output back
	w.Write([]byte(output))
}