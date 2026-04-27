package com.example.shopflow.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class ProductVariant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;

    private String attribut; // e.g., "Taille"
    private String valeur; // e.g., "M"
    private Integer stockSupplementaire;
    private Double prixDelta;
}