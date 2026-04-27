package com.example.shopflow.controller;

import com.example.shopflow.dto.CouponDTO;
import com.example.shopflow.dto.CouponRequest;
import com.example.shopflow.service.CouponService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/coupons")
@RequiredArgsConstructor
public class CouponController {

    private final CouponService couponService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CouponDTO> createCoupon(@Valid @RequestBody CouponRequest request) {
        CouponDTO coupon = couponService.createCoupon(request);
        return ResponseEntity.ok(coupon);
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<CouponDTO>> getAllCoupons(@RequestParam(defaultValue = "0") int page,
                                                         @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<CouponDTO> coupons = couponService.getAllCoupons(pageable);
        return ResponseEntity.ok(coupons);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CouponDTO> getCouponById(@PathVariable Long id) {
        CouponDTO coupon = couponService.getCouponById(id);
        return ResponseEntity.ok(coupon);
    }

    @GetMapping("/code/{code}")
    public ResponseEntity<CouponDTO> getCouponByCode(@PathVariable String code) {
        CouponDTO coupon = couponService.getCouponByCode(code);
        return ResponseEntity.ok(coupon);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CouponDTO> updateCoupon(@PathVariable Long id,
                                                  @Valid @RequestBody CouponRequest request) {
        CouponDTO coupon = couponService.updateCoupon(id, request);
        return ResponseEntity.ok(coupon);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteCoupon(@PathVariable Long id) {
        couponService.deleteCoupon(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/toggle")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CouponDTO> toggleCouponStatus(@PathVariable Long id) {
        CouponDTO coupon = couponService.toggleCouponStatus(id);
        return ResponseEntity.ok(coupon);
    }

    @GetMapping("/validate/{code}")
    public ResponseEntity<Boolean> validateCoupon(@PathVariable String code) {
        boolean isValid = couponService.isValidCoupon(code);
        return ResponseEntity.ok(isValid);
    }

    @PostMapping("/apply/{code}")
    public ResponseEntity<Double> applyCoupon(@PathVariable String code,
                                              @RequestParam double totalAmount) {
        if (!couponService.isValidCoupon(code)) {
            return ResponseEntity.badRequest().build();
        }

        double discount = couponService.calculateDiscount(code, totalAmount);
        return ResponseEntity.ok(discount);
    }
}