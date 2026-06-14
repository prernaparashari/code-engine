package executor

import (
	"context"
	"os"
	"os/exec"
	"time"
)

func runPython(code string) (string, error) {

	file := "temp.py"
	os.WriteFile(file, []byte(code), 0644)
	defer os.Remove(file)

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	cmd := exec.CommandContext(ctx, "python", file)

	output, err := cmd.CombinedOutput()

	if ctx.Err() == context.DeadlineExceeded {
		return "", err
	}

	return string(output), err
}