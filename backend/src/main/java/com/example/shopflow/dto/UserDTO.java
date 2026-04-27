package com.example.shopflow.dto;

import lombok.Data;

@Data
public class UserDTO {
    private Long id;
    private String email;
    private String prenom;
    private String nom;
    private String role;
    private Boolean actif;
}