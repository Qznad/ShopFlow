package com.example.shopflow.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class SellerProfileRequest {
    @NotBlank(message = "Shop name is required")
    @Size(max = 120, message = "Shop name must be less than 120 characters")
    private String nomBoutique;

    @Size(max = 1000, message = "Description must be less than 1000 characters")
    private String description;

    @Size(max = 500, message = "Logo URL must be less than 500 characters")
    private String logo;
}
