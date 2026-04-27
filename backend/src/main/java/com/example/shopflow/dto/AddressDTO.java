package com.example.shopflow.dto;

import lombok.Data;

@Data
public class AddressDTO {
    private Long id;
    private String rue;
    private String ville;
    private String codePostal;
    private String pays;
    private Boolean principal;
}
