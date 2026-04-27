package com.example.shopflow.dto;

import lombok.Data;

@Data
public class CartItemRequest {
    private Long productId;
    private Long variantId;
    private Integer quantite;
}
