package com.ecommerce.artisanshop.controller;

import com.ecommerce.artisanshop.model.Order;
import com.ecommerce.artisanshop.model.User;
import com.ecommerce.artisanshop.service.OrderService;
import com.ecommerce.artisanshop.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {
    
    @Autowired
    private OrderService orderService;
    
    @Autowired
    private UserService userService;
    
    private Long getCurrentUserId(Authentication authentication) {
        String email = authentication.getName();
        User user = userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }
    
    @PostMapping
    public ResponseEntity<Order> createOrder(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(orderService.createOrderFromCart(userId));
    }
    
    @GetMapping("/my-orders")
    public ResponseEntity<List<Order>> getMyOrders(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(orderService.getUserOrders(userId));
    }
}

