package com.example.backend.service;

import com.example.backend.dto.LoginRequest;
import com.example.backend.model.User;
import com.example.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Map<String, Object> login(LoginRequest req) {
        if (req == null || req.getIdentifier() == null || req.getIdentifier().isBlank()
                || req.getPassword() == null || req.getPassword().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "ID aur password dono bharo!");
        }

        String email = req.getIdentifier().trim().toLowerCase();
        System.out.println("Login attempt for email: " + email);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> {
                    System.out.println("User not found in DB for: " + email);
                    return new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User nahi mila!");
                });

        boolean matched = passwordEncoder.matches(req.getPassword(), user.getPassword());
        System.out.println("Password matched: " + matched + " | DB hash len: " +
                (user.getPassword() != null ? user.getPassword().length() : 0));

        if (!matched) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Password galat hai!");
        }

        return Map.of(
                "message", "Login safal raha! Swagat hai.",
                "userId", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail()
        );
    }
}
