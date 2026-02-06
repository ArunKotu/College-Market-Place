package com.example.MarketWorkSpace.controller;

import com.example.MarketWorkSpace.entity.MarketplaceItem;
import com.example.MarketWorkSpace.entity.MarketplaceItem.Category;
import com.example.MarketWorkSpace.entity.MarketplaceItem.Condition;
import com.example.MarketWorkSpace.service.MarketplaceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MarketplaceController {

    private final MarketplaceService service;

    public MarketplaceController(MarketplaceService service) {
        this.service = service;
    }

    // 1️⃣ POST → CREATE ITEM (BOOKS / NOTES / GADGETS)
    @PostMapping
    public MarketplaceItem create(@RequestBody MarketplaceItem item) {
        return service.save(item);
    }

    // 2️⃣ GET → ALL ITEMS OR BY CATEGORY
    @GetMapping
    public List<MarketplaceItem> getItems(
            @RequestParam(required = false) String category) {

        if (category != null) {
            Category enumCategory =
                    Category.valueOf(category.toUpperCase());
            return service.getByCategory(enumCategory);
        }

        return service.getAll();
    }


    // 3️⃣ GET → ITEM BY ID
    @GetMapping("/{id}")
    public MarketplaceItem getById(@PathVariable Long id) {
        return service.getById(id);
    }

    // 4️⃣ GET → COUNT (ALL OR BY CATEGORY)
    @GetMapping("/count")
    public long count(@RequestParam(required = false) Category category) {
        if (category != null) {
            return service.countByCategory(category);
        }
        return service.countAll();
    }

    // 5️⃣ GET → FILTER BY CONDITION
    @GetMapping("/condition/{condition}")
    public List<MarketplaceItem> getByCondition(
            @PathVariable Condition condition) {
        return service.getByCondition(condition);
    }

    // 6️⃣ GET → SEARCH BY NAME
    @GetMapping("/search")
    public List<MarketplaceItem> searchByName(
            @RequestParam String name) {
        return service.searchByName(name);
    }

    // 7️⃣ DELETE → ITEM BY ID
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/books")
    public List<MarketplaceItem> getAllItems() {
        return service.getAll();
    }
}
