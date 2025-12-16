$ErrorActionPreference = "Stop"
$baseUrl = "http://localhost:4000/api"

# 1. Login
Write-Host "Logging in..."
try {
    $loginRes = Invoke-RestMethod -Method Post -Uri "$baseUrl/auth/login" -ContentType "application/json" -Body '{"email":"teststudent@example.com","password":"password123"}'
    $token = $loginRes.data.token
    $headers = @{ "Authorization" = "Bearer $token" }
    Write-Host "Login Successful. Token obtained."
} catch {
    Write-Host "Login Failed: $_"
    exit 1
}

# 2. Submit PHQ-9 (High Risk)
Write-Host "`nTesting PHQ-9 (High Risk)..."
try {
    # Answers sum to 27 (3*9), severe depression
    $phq9Data = @{ answers = @(3,3,3,3,3,3,3,3,3) } | ConvertTo-Json
    $testRes = Invoke-RestMethod -Method Post -Uri "$baseUrl/tests/phq9" -Headers $headers -ContentType "application/json" -Body $phq9Data
    Write-Host "PHQ-9 Result: Score=$($testRes.data.score), Severity=$($testRes.data.severity)"
} catch {
    Write-Host "PHQ-9 Failed: $_"
}

# 3. Create Journal Entry (Negative Sentiment)
Write-Host "`nTesting Journal Entry..."
try {
    $journalData = @{ text = "I feel hopeless and everything is going wrong. It is all my fault." } | ConvertTo-Json
    $journalRes = Invoke-RestMethod -Method Post -Uri "$baseUrl/journal" -Headers $headers -ContentType "application/json" -Body $journalData
    Write-Host "Journal Entry Created. Sentiment=$($journalRes.data.sentiment), Flags=$($journalRes.data.cognitiveFlags -join ', ')"
} catch {
    Write-Host "Journal Failed: $_"
}

# 4. Chat Message
Write-Host "`nTesting Chat..."
try {
    $chatData = @{ text = "I am very anxious about my exams." } | ConvertTo-Json
    $chatRes = Invoke-RestMethod -Method Post -Uri "$baseUrl/chat/send" -Headers $headers -ContentType "application/json" -Body $chatData
    Write-Host "Chat Reply: $($chatRes.data.text)"
    Write-Host "Detected Emotion: $($chatRes.data.emotion)"
} catch {
    Write-Host "Chat Failed: $_"
}

# 5. Analytics
Write-Host "`nTesting Analytics..."
try {
    $moodRes = Invoke-RestMethod -Method Get -Uri "$baseUrl/analytics/mood" -Headers $headers
    Write-Host "Today's Mood Score: $($moodRes.data.todayScore)"
    Write-Host "Dominant Emotion: $($moodRes.data.todayEmotion)"
} catch {
    Write-Host "Analytics Failed: $_"
}
