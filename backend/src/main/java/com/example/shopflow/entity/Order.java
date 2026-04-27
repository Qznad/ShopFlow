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
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private User customer;

    @Enumerated(EnumType.STRING)
    private Status statut = Status.PENDING;

    private String numeroCommande;
    private String adresseLivraison;
    private Double sousTotal;
    private Double fraisLivraison;
    private Double totalTTC;
    private LocalDateTime dateCommande = LocalDateTime.now();

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    @JsonManagedReference
    @JsonProperty("orderItems")
    private List<OrderItem> lignes = new ArrayList<>();

    @JsonProperty("status")
    public Status getStatus() {
        return statut;
    }

    @JsonProperty("total")
    public Double getTotal() {
        return totalTTC;
    }

    public enum Status {
        PENDING, PAID, PROCESSING, SHIPPED, DELIVERED, CANCELLED
    }
}
