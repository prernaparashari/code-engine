package executor

import (
	"context"
	"os"
	"os/exec"
	"time"
)

func runJS(code string) (string, error) {

	file := "temp.js"
	os.WriteFile(file, []byte(code), 0644)
	defer os.Remove(file)

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	cmd := exec.CommandContext(ctx, "node", file)

	output, err := cmd.CombinedOutput()

	if ctx.Err() == context.DeadlineExceeded {
		return "", err
	}

	return string(output), err
}