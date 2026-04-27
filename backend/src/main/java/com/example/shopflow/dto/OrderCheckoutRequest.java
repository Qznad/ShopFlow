package com.example.shopflow.dto;

import lombok.Data;

@Data
public class OrderCheckoutRequest {
    private String adresseLivraison;
    private String couponCode;
}
