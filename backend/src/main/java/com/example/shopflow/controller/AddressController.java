package com.example.shopflow.controller;

import com.example.shopflow.dto.AddressDTO;
import com.example.shopflow.dto.AddressRequest;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.UserRepository;
import com.example.shopflow.service.AddressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<AddressDTO>> getAddresses(Authentication authentication) {
        return ResponseEntity.ok(addressService.getUserAddresses(getCurrentUser(authentication)));
    }

    @PostMapping
    public ResponseEntity<AddressDTO> createAddress(Authentication authentication,
                                                    @Valid @RequestBody AddressRequest request) {
        return ResponseEntity.ok(addressService.createAddress(getCurrentUser(authentication), request));
    }

    @PutMapping("/{addressId}")
    public ResponseEntity<AddressDTO> updateAddress(Authentication authentication,
                                                    @PathVariable Long addressId,
                                                    @Valid @RequestBody AddressRequest request) {
        return ResponseEntity.ok(addressService.updateAddress(getCurrentUser(authentication), addressId, request));
    }

    @DeleteMapping("/{addressId}")
    public ResponseEntity<Void> deleteAddress(Authentication authentication, @PathVariable Long addressId) {
        addressService.deleteAddress(getCurrentUser(authentication), addressId);
        return ResponseEntity.noContent().build();
    }

    private User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
