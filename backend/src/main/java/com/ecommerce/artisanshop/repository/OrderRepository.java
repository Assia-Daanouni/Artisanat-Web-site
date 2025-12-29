package com.ecommerce.artisanshop.repository;

import com.ecommerce.artisanshop.model.Order;
import com.ecommerce.artisanshop.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserOrderByCreatedAtDesc(User user);
}

