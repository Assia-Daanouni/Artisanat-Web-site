package com.ecommerce.artisanshop.controller;

import com.ecommerce.artisanshop.dto.AuthResponse;
import com.ecommerce.artisanshop.dto.LoginRequest;
import com.ecommerce.artisanshop.dto.RegisterRequest;
import com.ecommerce.artisanshop.model.User;
import com.ecommerce.artisanshop.security.JwtUtil;
import com.ecommerce.artisanshop.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Autowired
    private AuthenticationManager authenticationManager;
    
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        System.out.println("Register - Email: " + request.getEmail());
        User user = userService.register(request.getEmail(), request.getPassword(), request.getName());
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        
        System.out.println("Register - Token généré: " + token);
        System.out.println("Register - Rôle: " + user.getRole().name());
        
        return ResponseEntity.ok(new AuthResponse(
            token, 
            user.getEmail(), 
            user.getName(), 
            user.getRole().name()
        ));
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        System.out.println("Login - Tentative pour: " + request.getEmail());
        
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        
        SecurityContextHolder.getContext().setAuthentication(authentication);
        
        User user = userService.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        
        System.out.println("Login - Réussi pour: " + user.getEmail());
        System.out.println("Login - Token généré: " + token);
        System.out.println("Login - Rôle: " + user.getRole().name());
        
        return ResponseEntity.ok(new AuthResponse(
            token, 
            user.getEmail(), 
            user.getName(), 
            user.getRole().name()
        ));
    }
    
    @GetMapping("/me")
    public ResponseEntity<User> getCurrentUser(Principal principal) {
        System.out.println("GetCurrentUser - Principal: " + principal);
        
        if (principal == null) {
            System.err.println("GetCurrentUser - Principal est NULL!");
            // Vérifier le contexte de sécurité
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            System.out.println("GetCurrentUser - Authentication: " + auth);
            System.out.println("GetCurrentUser - Authenticated: " + (auth != null && auth.isAuthenticated()));
            
            // Si l'authentication existe mais pas le principal, utiliser le nom d'authentication
            if (auth != null && auth.isAuthenticated() && auth.getName() != null) {
                System.out.println("GetCurrentUser - Utilisation du nom d'authentication: " + auth.getName());
                User user = userService.findByEmail(auth.getName())
                        .orElseThrow(() -> new RuntimeException("User not found"));
                return ResponseEntity.ok(user);
            }
            
            throw new RuntimeException("User not authenticated");
        }
        
        System.out.println("GetCurrentUser - Nom du principal: " + principal.getName());
        
        User user = userService.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(user);
    }
    
    @GetMapping("/oauth2/success")
    public ResponseEntity<AuthResponse> oauth2Success(Principal principal) {
        User user = userService.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name());
        return ResponseEntity.ok(new AuthResponse(token, user.getEmail(), user.getName(), user.getRole().name()));
    }
    
    @GetMapping("/oauth2/failure")
    public ResponseEntity<String> oauth2Failure() {
        return ResponseEntity.badRequest().body("OAuth2 authentication failed");
    }
}

