package com.example.shopflow.service;

import com.example.shopflow.dto.SellerProfileDTO;
import com.example.shopflow.dto.SellerProfileRequest;
import com.example.shopflow.entity.SellerProfile;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.SellerProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SellerProfileService {

    private final SellerProfileRepository sellerProfileRepository;

    public SellerProfileDTO getMyProfile(User user) {
        SellerProfile profile = sellerProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("Seller profile not found"));
        return mapToDTO(profile);
    }

    public SellerProfileDTO getProfileByUserId(Long userId) {
        SellerProfile profile = sellerProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Seller profile not found"));
        return mapToDTO(profile);
    }

    @Transactional
    public SellerProfileDTO upsertProfile(User user, SellerProfileRequest request) {
        if (user.getRole() != User.Role.SELLER) {
            throw new RuntimeException("Only sellers can manage seller profiles");
        }

        SellerProfile profile = sellerProfileRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    SellerProfile created = new SellerProfile();
                    created.setUser(user);
                    created.setNote(0.0);
                    return created;
                });

        profile.setNomBoutique(request.getNomBoutique());
        profile.setDescription(request.getDescription());
        profile.setLogo(request.getLogo());

        return mapToDTO(sellerProfileRepository.save(profile));
    }

    private SellerProfileDTO mapToDTO(SellerProfile profile) {
        SellerProfileDTO dto = new SellerProfileDTO();
        dto.setId(profile.getId());
        dto.setUserId(profile.getUser().getId());
        dto.setSellerName(profile.getUser().getPrenom() + " " + profile.getUser().getNom());
        dto.setNomBoutique(profile.getNomBoutique());
        dto.setDescription(profile.getDescription());
        dto.setLogo(profile.getLogo());
        dto.setNote(profile.getNote());
        return dto;
    }
}
