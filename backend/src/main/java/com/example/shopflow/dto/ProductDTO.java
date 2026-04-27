package com.example.shopflow.dto;

import lombok.Data;
import java.util.List;

@Data
public class ProductDTO {
    private Long id;
    private String nom;
    private String description;
    private Double prix;
    private Double prixPromo;
    private Integer stock;
    private Boolean actif;
    private List<String> images;
    private List<Long> categoryIds;
    private Long sellerId;
}