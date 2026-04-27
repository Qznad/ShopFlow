package com.example.shopflow.controller;

import com.example.shopflow.dto.SellerProfileDTO;
import com.example.shopflow.dto.SellerProfileRequest;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.UserRepository;
import com.example.shopflow.service.SellerProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/seller-profiles")
@RequiredArgsConstructor
public class SellerProfileController {

    private final SellerProfileService sellerProfileService;
    private final UserRepository userRepository;

    @GetMapping("/me")
    public ResponseEntity<SellerProfileDTO> getMyProfile(Authentication authentication) {
        return ResponseEntity.ok(sellerProfileService.getMyProfile(getCurrentUser(authentication)));
    }

    @PostMapping("/me")
    public ResponseEntity<SellerProfileDTO> upsertMyProfile(Authentication authentication,
                                                            @Valid @RequestBody SellerProfileRequest request) {
        return ResponseEntity.ok(sellerProfileService.upsertProfile(getCurrentUser(authentication), request));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<SellerProfileDTO> getProfileByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(sellerProfileService.getProfileByUserId(userId));
    }

    private User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
