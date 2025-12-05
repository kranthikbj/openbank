package com.antigravity.banking.controller;

import com.antigravity.banking.dto.AuthResponse;
import com.antigravity.banking.dto.LoginRequest;
import com.antigravity.banking.dto.RegisterRequest;
import com.antigravity.banking.model.Role;
import com.antigravity.banking.model.User;
import com.antigravity.banking.repository.UserRepository;
import com.antigravity.banking.service.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        var user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .role(Role.USER)
                .build();
        repository.save(user);
        var jwtToken = jwtService.generateToken(new UserDetailsServiceImpl(repository).loadUserByUsername(user.getUsername()));
        // Note: Hacky usage of service direct instantiation for token generation, better to use UserDetails from User object if it implemented it
        // Or better, let's just implement UserDetails on User Entity or map it.
        // For now, I'll map it manually here to avoid changing User Entity too much in this step.
        // Actually, UserDetailsServiceImpl loads from DB, which works.
        
        return ResponseEntity.ok(AuthResponse.builder()
                .token(jwtToken)
                .username(user.getUsername())
                .role(user.getRole().name())
                .build());
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );
        var user = repository.findByUsername(request.getUsername()).orElseThrow();
        var userDetails = new UserDetailsServiceImpl(repository).loadUserByUsername(user.getUsername());
        var jwtToken = jwtService.generateToken(userDetails);
        return ResponseEntity.ok(AuthResponse.builder()
                .token(jwtToken)
                .username(user.getUsername())
                .role(user.getRole().name())
                .build());
    }
}
