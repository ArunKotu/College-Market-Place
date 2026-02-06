package com.example.MarketWorkSpace.service;

import com.example.MarketWorkSpace.dto.AIRequest;
import com.example.MarketWorkSpace.dto.AIResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class AIService {

    // ✅ SAME API KEY — NO NEED TO CHANGE
    private final String apiKey = "JNJQoit343Yr7aMCmxmfhAEmh1IJTwSTcNGcOr7I";

    // ✅ COHERE CHAT ENDPOINT
    private final String apiUrl = "https://api.cohere.ai/v1/chat";

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper mapper = new ObjectMapper();

    public AIResponse generateSuggestion(AIRequest request) throws Exception {

        String message = String.format("""
                You are an AI helping college students sell used items.

                Category: %s
                Item Name: %s
                Condition: %s
                Original Price: %.2f

                Respond ONLY in valid JSON:
                {
                  "description": "short attractive description",
                  "price": number
                }
                """,
                request.getCategory(),
                request.getName(),
                request.getCondition(),
                request.getOriginalPrice()
        );

        // 🔹 REQUEST BODY (COHERE CHAT FORMAT)
        Map<String, Object> body = new HashMap<>();
        body.put("model", "command-r-08-2024");
        body.put("message", message);
        body.put("temperature", 0.7);

        // 🔐 HEADERS
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        HttpEntity<Map<String, Object>> entity =
                new HttpEntity<>(body, headers);

        // 📡 CALL COHERE
        ResponseEntity<Map> response =
                restTemplate.postForEntity(apiUrl, entity, Map.class);

        // 📦 COHERE RETURNS TEXT DIRECTLY
        String text = response.getBody().get("text").toString();

        // 🧾 PARSE AI JSON
        Map<String, Object> parsed =
                mapper.readValue(text, Map.class);

        return new AIResponse(
                parsed.get("description").toString(),
                Double.parseDouble(parsed.get("price").toString())
        );
    }
}
