package services

import (
	"net/http"
	"os"
)

type headerRoundTripper struct {
	rt http.RoundTripper
}

func (h headerRoundTripper) RoundTrip(req *http.Request) (*http.Response, error) {
	cloned := req.Clone(req.Context())

	workerKey := os.Getenv("WORKER_KEY")
	if workerKey != "" {
		cloned.Header.Set("X-Worker-Key", workerKey)
	}

	return h.rt.RoundTrip(cloned)
}

var httpClient = &http.Client{
	Transport: headerRoundTripper{
		rt: http.DefaultTransport,
	},
}
