package com.example.shopflow.entity;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
public class Cart {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "customer_id")
    private User customer;

    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    @JsonProperty("items")
    private List<CartItem> lignes = new ArrayList<>();

    private LocalDateTime dateModification = LocalDateTime.now();

    @JsonProperty("total")
    public Double getTotal() {
        return lignes.stream()
                .mapToDouble(item -> item.getQuantite() * item.getPrixUnitaire())
                .sum();
    }
}
