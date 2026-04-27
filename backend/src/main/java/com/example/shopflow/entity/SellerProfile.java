package com.example.shopflow.entity;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class SellerProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String nomBoutique;
    private String description;
    private String logo;
    private Double note;
}