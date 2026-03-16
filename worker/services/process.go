package services

import (
	"fmt"
	"log"
)

func ProcessUsers() error {
	log.Println("Starting daily phrase distribution...")

	// Pega os usuarios ativos
	users, err := getActiveUsers()
	if err != nil {
		return fmt.Errorf("error getting users: %v", err)
	}

	log.Printf("Processing %d users\n", len(users))

	// Loop para cada usuario
	for _, user := range users {
		log.Printf("Processing user %s with %d categories\n", user.ID, len(user.Categories))

		// Move as frases atuais para enviadas.
		for _, phrase := range user.CurrentPhrases {

			if err := removeCurrentPhrase(user.ID, phrase.ID); err != nil {
				log.Printf("Error removing current phrase for user %s: %v\n", user.ID, err)
				continue
			}

			if err := moveToSent(user.ID, phrase.ID); err != nil {
				log.Printf("Error moving current phrase to sent for user %s: %v\n", user.ID, err)
			} else {
				log.Printf("Moved current phrase to sent for user %s\n", user.ID)
			}
		}

		// Processar cada categoria
		for _, category := range user.Categories {
			log.Printf("Processing category %s for user %s\n", category.Name, user.ID)

			// Adicionar frases disponíveis para pendentes
			availablePhrases, err := getAvailablePhrases(category.ID, user.ID)
			if err != nil {
				log.Printf(
					"Error getting available phrases for user %s, category %s: %v\n",
					user.ID,
					category.Name,
					err,
				)
				continue
			}

			for _, phrase := range availablePhrases {
				if err := addPhrasePending(user.ID, phrase.ID); err != nil {
					log.Printf(
						"Error adding phrase to pending for user %s: %v\n",
						user.ID,
						err,
					)
				}
			}

			// Obter frases pendentes
			pendingPhrases, err := getUserPendingPhrases(user.ID, category.ID)
			if err != nil {
				log.Printf(
					"Error getting pending phrases for user %s, category %s: %v\n",
					user.ID,
					category.Name,
					err,
				)
				continue
			}

			// Se não houver pendentes, redefinir enviadas → pendentes
			if len(pendingPhrases) == 0 {
				sentPhrases, err := getUserSentPhrases(user.ID, category.ID)
				if err != nil {
					log.Printf(
						"Error getting sent phrases for user %s, category %s: %v\n",
						user.ID,
						category.Name,
						err,
					)
					continue
				}

				for _, phrase := range sentPhrases {
					if err := moveToPending(user.ID, phrase.PhraseID); err != nil {
						log.Printf(
							"Error moving sent phrase to pending for user %s: %v\n",
							user.ID,
							err,
						)
					}
				}

				// Re-obter frases pendentes após redefinição
				pendingPhrases, err = getUserPendingPhrases(user.ID, category.ID)
				if err != nil {
					log.Printf(
						"Error reloading pending phrases for user %s, category %s: %v\n",
						user.ID,
						category.Name,
						err,
					)
					continue
				}
			}

			// Selecionar frase aleatória
			if len(pendingPhrases) > 0 {
				randomIndex := RandomInt(len(pendingPhrases))
				selectedPhrase := pendingPhrases[randomIndex]

				if err := addCurrentPhrase(user.ID, selectedPhrase.PhraseID); err != nil {
					log.Printf(
						"Error adding current phrase for user %s: %v\n",
						user.ID,
						err,
					)
				} else {
					log.Printf(
						"Set new current phrase for user %s, category %s\n",
						user.ID,
						category.Name,
					)
				}
			} else {
				log.Printf(
					"No phrases available for user %s, category %s\n",
					user.ID,
					category.Name,
				)
			}
		}
	}

	log.Println("Daily phrase distribution completed!")
	return nil
}
