package com.example.MarketWorkSpace.repository;

import com.example.MarketWorkSpace.entity.MarketplaceItem;
import com.example.MarketWorkSpace.entity.MarketplaceItem.Category;
import com.example.MarketWorkSpace.entity.MarketplaceItem.Condition;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MarketplaceRepository extends JpaRepository<MarketplaceItem, Long> {

    // CATEGORY FILTER
    List<MarketplaceItem> findByCategory(Category category);

    // COUNT BY CATEGORY
    long countByCategory(Category category);

    // CONDITION FILTER
    List<MarketplaceItem> findByCondition(Condition condition);

    // NAME SEARCH
    List<MarketplaceItem> findByNameContainingIgnoreCase(String name);
}
