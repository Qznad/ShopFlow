package com.example.shopflow.dto;

import lombok.Data;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Data
public class CategoryDTO {
    private Long id;

    @NotBlank(message = "Name is required")
    @Size(max = 100, message = "Name must be less than 100 characters")
    private String nom;

    @Size(max = 500, message = "Description must be less than 500 characters")
    private String description;

    private Long parentId;
    private String parentName;
}