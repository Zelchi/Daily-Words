package main

import (
	"fmt"
	"log"
	"os"
	"runtime"
	"worker/services"

	_ "github.com/joho/godotenv/autoload"
	"github.com/robfig/cron/v3"
)

func main() {
	runtime.GOMAXPROCS(2)
	fmt.Println("Núcleos ativos:", runtime.GOMAXPROCS(0))

	workerKey := os.Getenv("WORKER_KEY")
	if workerKey == "" {
		log.Fatal("WORKER_KEY is not set")
	}

	// Para rodar imediatamente
	if true {
		log.Println("Running immediately...")
		if err := services.ProcessUsers(); err != nil {
			log.Fatalf("Error processing users: %v", err)
		}
		return
	}

	c := cron.New()
	c.AddFunc("0 4 * * *", func() {
		if err := services.ProcessUsers(); err != nil {
			log.Printf("Error in cron job: %v", err)
		}
	})

	log.Println("Worker started. Running daily at 4:00 AM...")
	c.Start()

	select {}
}
