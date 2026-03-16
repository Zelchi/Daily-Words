package services

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"worker/config"
)

type Phrase struct {
	ID         string `json:"id"`
	CategoryID string `json:"categoryId"`
}

type PhraseSent struct {
	PhraseID string `json:"phraseId"`
}

type PhrasePending struct {
	ID       string `json:"id"`
	PhraseID string `json:"phraseId"`
}

type PhrasesResponse struct {
	Phrases []Phrase `json:"phrases"`
}

type PendingPhrasesResponse struct {
	Phrases []PhrasePending `json:"phrases"`
}

func getAvailablePhrases(categoryID, userID string) ([]Phrase, error) {
	url := fmt.Sprintf("%s/phrases/available?categoryId=%s&userId=%s", config.BaseURL, categoryID, userID)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	var result PhrasesResponse
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return result.Phrases, nil
}

func getUserPendingPhrases(userID, categoryID string) ([]PhrasePending, error) {
	url := fmt.Sprintf("%s/users/%s/pending?categoryId=%s", config.BaseURL, userID, categoryID)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	var result PendingPhrasesResponse
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return result.Phrases, nil
}

func getUserSentPhrases(userID, categoryID string) ([]PhraseSent, error) {
	url := fmt.Sprintf("%s/users/%s/sent?categoryId=%s", config.BaseURL, userID, categoryID)
	resp, err := httpClient.Get(url)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	var result struct {
		Phrases []PhraseSent `json:"phrases"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return result.Phrases, nil
}

func addCurrentPhrase(userID, phraseID string) error {
	data := map[string]string{
		"userId":   userID,
		"phraseId": phraseID,
	}
	jsonData, _ := json.Marshal(data)

	resp, err := httpClient.Post(config.BaseURL+"/current-phrase/add", "application/json", bytes.NewBuffer(jsonData))
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("failed to add current phrase: %s", string(body))
	}

	return nil
}

func removeCurrentPhrase(userID, phraseID string) error {
	data := map[string]string{
		"userId":   userID,
		"phraseId": phraseID,
	}
	jsonData, _ := json.Marshal(data)

	resp, err := httpClient.Post(config.BaseURL+"/current-phrase/remove", "application/json", bytes.NewBuffer(jsonData))
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("failed to remove current phrase: %s", string(body))
	}

	return nil
}

func moveToSent(userID, phraseID string) error {
	data := map[string]string{
		"userId":   userID,
		"phraseId": phraseID,
	}
	jsonData, _ := json.Marshal(data)

	resp, err := httpClient.Post(config.BaseURL+"/move-to-sent", "application/json", bytes.NewBuffer(jsonData))
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("failed to move to sent: %s", string(body))
	}

	return nil
}

func moveToPending(userID, phraseID string) error {
	data := map[string]string{
		"userId":   userID,
		"phraseId": phraseID,
	}
	jsonData, _ := json.Marshal(data)

	resp, err := httpClient.Post(config.BaseURL+"/move-to-pending", "application/json", bytes.NewBuffer(jsonData))
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		body, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("failed to move to pending: %s", string(body))
	}

	return nil
}

func addPhrasePending(userID, phraseID string) error {
	data := map[string]string{
		"userId":   userID,
		"phraseId": phraseID,
	}
	jsonData, _ := json.Marshal(data)

	resp, err := httpClient.Post(config.BaseURL+"/pending", "application/json", bytes.NewBuffer(jsonData))
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusCreated {
		body, _ := io.ReadAll(resp.Body)
		return fmt.Errorf("failed to add pending: %s", string(body))
	}

	return nil
}
