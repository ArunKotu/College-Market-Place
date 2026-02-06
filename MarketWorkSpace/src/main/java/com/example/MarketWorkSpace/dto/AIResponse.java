package com.example.MarketWorkSpace.dto;

public class AIResponse {
    private String description;
    private Double suggestedPrice;

    // getters & setters

    public AIResponse(String description, Double suggestedPrice) {
        this.description = description;
        this.suggestedPrice = suggestedPrice;
    }

    public Double getSuggestedPrice() {
        return suggestedPrice;
    }

    public void setSuggestedPrice(Double suggestedPrice) {
        this.suggestedPrice = suggestedPrice;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
