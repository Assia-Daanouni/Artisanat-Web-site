package com.ecommerce.artisanshop.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        
        final String authHeader = request.getHeader("Authorization");
        
        System.out.println("JwtFilter - Header Authorization: " + authHeader);
        System.out.println("JwtFilter - URL: " + request.getRequestURI());
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            System.out.println("JwtFilter - Pas de token JWT, continuation...");
            chain.doFilter(request, response);
            return;
        }
        
        try {
            final String jwt = authHeader.substring(7);
            System.out.println("JwtFilter - Token JWT: " + jwt.substring(0, Math.min(jwt.length(), 20)) + "...");
            
            final String email = jwtUtil.extractEmail(jwt);
            final String role = jwtUtil.extractRole(jwt);
            
            System.out.println("JwtFilter - Email extrait: " + email);
            System.out.println("JwtFilter - Rôle extrait: " + role);
            
            if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                if (jwtUtil.validateToken(jwt, email)) {
                    System.out.println("JwtFilter - Token valide, création authentication...");
                    
                    UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                            email,
                            null,
                            Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + role))
                    );
                    authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authToken);
                    
                    System.out.println("JwtFilter - Authentication ajoutée au SecurityContext");
                } else {
                    System.out.println("JwtFilter - Token invalide");
                }
            }
        } catch (Exception e) {
            System.err.println("JwtFilter - Erreur: " + e.getMessage());
            e.printStackTrace();
        }
        
        chain.doFilter(request, response);
    }
}