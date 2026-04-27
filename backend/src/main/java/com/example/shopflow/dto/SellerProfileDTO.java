package com.example.shopflow.dto;

import lombok.Data;

@Data
public class SellerProfileDTO {
    private Long id;
    private Long userId;
    private String sellerName;
    private String nomBoutique;
    private String description;
    private String logo;
    private Double note;
}
