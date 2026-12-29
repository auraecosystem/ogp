package main

import (
    "encoding/json"
    "fmt"
    "io"
    "net/http"
    "net/url"
)

const baseURL = "https://api.lmlm.io"

func apiGet(path string, params map[string]string, apiKey string) (map[string]interface{}, error) {
    u, _ := url.Parse(baseURL + path)
    q := u.Query()
    for k, v := range params {
        q.Set(k, v)
    }
    u.RawQuery = q.Encode()

    req, _ := http.NewRequest("GET", u.String(), nil)
    req.Header.Set("Authorization", "Bearer "+apiKey)

    resp, err := http.DefaultClient.Do(req)
    if err != nil {
        return nil, err
    }
    defer resp.Body.Close()

    body, _ := io.ReadAll(resp.Body)
    var result map[string]interface{}
    json.Unmarshal(body, &result)
    return result, nil
}

func main() {
    data, _ := apiGet("/profile2", map[string]string{
        "username": "username123",
    }, "YOUR_API_KEY")

    body := data["body"].(map[string]interface{})
    fmt.Printf("Username: %s\n", body["username"])
    fmt.Printf("Followers: %.0f\n", body["follower_count"])
}
