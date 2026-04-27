package com.example.shopflow.dto;

import lombok.Data;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

@Data
public class CouponRequest {
    @NotBlank(message = "Code is required")
    @Size(min = 3, max = 20, message = "Code must be between 3 and 20 characters")
    private String code;

    @NotNull(message = "Type is required")
    private String type; // "PERCENT" or "FIXED"

    @NotNull(message = "Value is required")
    @Positive(message = "Value must be positive")
    private Double valeur;

    @NotNull(message = "Expiration date is required")
    @Future(message = "Expiration date must be in the future")
    private LocalDateTime dateExpiration;

    @Min(value = 1, message = "Maximum usages must be at least 1")
    private Integer usagesMax;
}