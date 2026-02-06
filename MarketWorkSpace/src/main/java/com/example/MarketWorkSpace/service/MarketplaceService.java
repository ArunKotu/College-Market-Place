package com.example.MarketWorkSpace.service;

import com.example.MarketWorkSpace.entity.MarketplaceItem;
import com.example.MarketWorkSpace.entity.MarketplaceItem.Category;
import com.example.MarketWorkSpace.entity.MarketplaceItem.Condition;
import com.example.MarketWorkSpace.repository.MarketplaceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarketplaceService {

    private final MarketplaceRepository repository;

    public MarketplaceService(MarketplaceRepository repository) {
        this.repository = repository;
    }

    // SAVE
    public MarketplaceItem save(MarketplaceItem item) {
        return repository.save(item);
    }

    // GET ALL
    public List<MarketplaceItem> getAll() {
        return repository.findAll();
    }

    // GET BY CATEGORY
    public List<MarketplaceItem> getByCategory(Category category) {
        return repository.findByCategory(category);
    }

    // GET BY ID
    public MarketplaceItem getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found with id: " + id));
    }

    // COUNT ALL
    public long countAll() {
        return repository.count();
    }

    // COUNT BY CATEGORY
    public long countByCategory(Category category) {
        return repository.countByCategory(category);
    }

    // FILTER BY CONDITION
    public List<MarketplaceItem> getByCondition(Condition condition) {
        return repository.findByCondition(condition);
    }

    // SEARCH BY NAME
    public List<MarketplaceItem> searchByName(String name) {
        return repository.findByNameContainingIgnoreCase(name);
    }

    // DELETE
    public void delete(Long id) {
        repository.deleteById(id);
    }
}
