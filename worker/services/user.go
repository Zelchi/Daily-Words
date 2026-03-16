package services

import (
	"encoding/json"
	"worker/config"
)

type Category struct {
	ID   string `json:"id"`
	Name string `json:"name"`
}

type CurrentPhrase struct {
	ID         string `json:"id"`
	CategoryID string `json:"categoryId"`
}

type User struct {
	ID             string          `json:"id"`
	Categories     []Category      `json:"categories"`
	CurrentPhrases []CurrentPhrase `json:"currentPhrases"`
	SentPhrases    []PhraseSent    `json:"sentPhrases"`
	PendingPhrases []PhrasePending `json:"pendingPhrases"`
}

type UsersResponse struct {
	Users []User `json:"users"`
}

func getActiveUsers() ([]User, error) {
	resp, err := httpClient.Get(config.BaseURL + "/users")
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	var result UsersResponse
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return result.Users, nil
}
