package com.ecommerce.artisanshop.controller;

import com.ecommerce.artisanshop.model.Cart;
import com.ecommerce.artisanshop.model.User;
import com.ecommerce.artisanshop.service.CartService;
import com.ecommerce.artisanshop.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "*")
public class CartController {
    
    @Autowired
    private CartService cartService;
    
    @Autowired
    private UserService userService;
    
    private Long getCurrentUserId(Authentication authentication) {
        String email = authentication.getName();
        User user = userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }
    
    @GetMapping
    public ResponseEntity<Cart> getCart(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(cartService.getCart(userId));
    }
    
    @PostMapping("/add")
    public ResponseEntity<Cart> addItem(@RequestBody AddItemRequest request, Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(cartService.addItemToCart(userId, request.getProductId(), request.getQuantity()));
    }
    
    @PutMapping("/items/{cartItemId}")
    public ResponseEntity<Cart> updateItem(@PathVariable Long cartItemId, 
                                          @RequestBody UpdateQuantityRequest request,
                                          Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        return ResponseEntity.ok(cartService.updateCartItem(userId, cartItemId, request.getQuantity()));
    }
    
    @DeleteMapping("/items/{cartItemId}")
    public ResponseEntity<Void> removeItem(@PathVariable Long cartItemId, Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        cartService.removeItemFromCart(userId, cartItemId);
        return ResponseEntity.ok().build();
    }
    
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(Authentication authentication) {
        Long userId = getCurrentUserId(authentication);
        cartService.clearCart(userId);
        return ResponseEntity.ok().build();
    }
    
    public static class AddItemRequest {
        private Long productId;
        private Integer quantity;
        
        public Long getProductId() { return productId; }
        public void setProductId(Long productId) { this.productId = productId; }
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
    }
    
    public static class UpdateQuantityRequest {
        private Integer quantity;
        
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }
    }
}

