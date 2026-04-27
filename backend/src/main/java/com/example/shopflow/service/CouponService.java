package com.example.shopflow.service;

import com.example.shopflow.dto.CouponDTO;
import com.example.shopflow.dto.CouponRequest;
import com.example.shopflow.entity.Coupon;
import com.example.shopflow.repository.CouponRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class CouponService {

    private final CouponRepository couponRepository;

    @Transactional
    public CouponDTO createCoupon(CouponRequest request) {
        if (couponRepository.findByCode(request.getCode()).isPresent()) {
            throw new RuntimeException("Coupon code already exists");
        }

        Coupon coupon = new Coupon();
        coupon.setCode(request.getCode());
        coupon.setType(Coupon.Type.valueOf(request.getType().toUpperCase()));
        coupon.setValeur(request.getValeur());
        coupon.setDateExpiration(request.getDateExpiration());
        coupon.setUsagesMax(request.getUsagesMax());
        coupon.setUsagesActuels(0);
        coupon.setActif(true);

        coupon = couponRepository.save(coupon);
        return mapToDTO(coupon);
    }

    public Page<CouponDTO> getAllCoupons(Pageable pageable) {
        return couponRepository.findAll(pageable).map(this::mapToDTO);
    }

    public CouponDTO getCouponById(Long id) {
        Coupon coupon = couponRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));
        return mapToDTO(coupon);
    }

    public CouponDTO getCouponByCode(String code) {
        Coupon coupon = couponRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));
        return mapToDTO(coupon);
    }

    @Transactional
    public CouponDTO updateCoupon(Long id, CouponRequest request) {
        Coupon coupon = couponRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));

        // Check if code is being changed and if it's already taken
        if (!coupon.getCode().equals(request.getCode()) &&
            couponRepository.findByCode(request.getCode()).isPresent()) {
            throw new RuntimeException("Coupon code already exists");
        }

        coupon.setCode(request.getCode());
        coupon.setType(Coupon.Type.valueOf(request.getType().toUpperCase()));
        coupon.setValeur(request.getValeur());
        coupon.setDateExpiration(request.getDateExpiration());
        coupon.setUsagesMax(request.getUsagesMax());

        coupon = couponRepository.save(coupon);
        return mapToDTO(coupon);
    }

    @Transactional
    public void deleteCoupon(Long id) {
        Coupon coupon = couponRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));
        couponRepository.delete(coupon);
    }

    @Transactional
    public CouponDTO toggleCouponStatus(Long id) {
        Coupon coupon = couponRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));

        coupon.setActif(!coupon.getActif());
        coupon = couponRepository.save(coupon);
        return mapToDTO(coupon);
    }

    public boolean isValidCoupon(String code) {
        return couponRepository.findByCode(code)
                .map(coupon -> coupon.getActif() &&
                               coupon.getDateExpiration().isAfter(LocalDateTime.now()) &&
                               coupon.getUsagesActuels() < coupon.getUsagesMax())
                .orElse(false);
    }

    @Transactional
    public void useCoupon(String code) {
        Coupon coupon = couponRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));

        if (!coupon.getActif()) {
            throw new RuntimeException("Coupon is not active");
        }

        if (coupon.getDateExpiration().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Coupon has expired");
        }

        if (coupon.getUsagesActuels() >= coupon.getUsagesMax()) {
            throw new RuntimeException("Coupon usage limit exceeded");
        }

        coupon.setUsagesActuels(coupon.getUsagesActuels() + 1);
        couponRepository.save(coupon);
    }

    public double calculateDiscount(String code, double totalAmount) {
        Coupon coupon = couponRepository.findByCode(code)
                .orElseThrow(() -> new RuntimeException("Coupon not found"));

        if (coupon.getType() == Coupon.Type.PERCENT) {
            return totalAmount * (coupon.getValeur() / 100.0);
        } else {
            return Math.min(coupon.getValeur(), totalAmount);
        }
    }

    private CouponDTO mapToDTO(Coupon coupon) {
        CouponDTO dto = new CouponDTO();
        dto.setId(coupon.getId());
        dto.setCode(coupon.getCode());
        dto.setType(coupon.getType().toString());
        dto.setValeur(coupon.getValeur());
        dto.setDateExpiration(coupon.getDateExpiration());
        dto.setUsagesMax(coupon.getUsagesMax());
        dto.setUsagesActuels(coupon.getUsagesActuels());
        dto.setActif(coupon.getActif());
        return dto;
    }
}