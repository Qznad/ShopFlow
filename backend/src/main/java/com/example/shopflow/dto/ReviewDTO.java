package com.example.shopflow.dto;

import lombok.Data;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

@Data
public class ReviewDTO {
    private Long id;

    @NotNull(message = "Product ID is required")
    private Long productId;

    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    private Integer note;

    @Size(max = 1000, message = "Comment must be less than 1000 characters")
    private String commentaire;

    private LocalDateTime dateCreation;
    private Boolean approuve;

    // Customer info
    private Long customerId;
    private String customerName;
}