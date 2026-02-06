package com.example.MarketWorkSpace.controller;

import com.example.MarketWorkSpace.dto.AIRequest;
import com.example.MarketWorkSpace.dto.AIResponse;
import com.example.MarketWorkSpace.service.AIService;
import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/suggest")
    public AIResponse suggest(@RequestBody AIRequest request) throws Exception {
        return aiService.generateSuggestion(request);
    }
}
