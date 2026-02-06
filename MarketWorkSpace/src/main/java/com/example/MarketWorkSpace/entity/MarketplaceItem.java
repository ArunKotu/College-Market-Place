package com.example.MarketWorkSpace.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "marketplace_items")
public class MarketplaceItem {

    public enum Category {
        BOOKS, GADGETS, NOTES
    }

    public enum Condition {
        NEW, GOOD, FAIR
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private Category category;

    private String name;

    @Column(name = "original_price")
    private Double originalPrice;

    // 🔴 FIX IS HERE
    @Enumerated(EnumType.STRING)
    @Column(name = "item_condition")   // ✅ safe column name
    private Condition condition;

    private String description;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    // REQUIRED BY JPA
    public MarketplaceItem() {}

    // getters & setters
    public Long getId() { return id; }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Double getOriginalPrice() { return originalPrice; }
    public void setOriginalPrice(Double originalPrice) { this.originalPrice = originalPrice; }

    public Condition getCondition() { return condition; }
    public void setCondition(Condition condition) { this.condition = condition; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getCreatedAt() { return createdAt; }
}
