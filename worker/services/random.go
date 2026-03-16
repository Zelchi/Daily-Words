package services

import (
	"math/rand"
	"sync"
	"time"
)

var (
	randomSource = rand.New(rand.NewSource(time.Now().UnixNano()))
	randomMutex  sync.Mutex
)

func RandomInt(max int) int {
	if max <= 0 {
		return 0
	}

	randomMutex.Lock()
	defer randomMutex.Unlock()

	return randomSource.Intn(max)
}
