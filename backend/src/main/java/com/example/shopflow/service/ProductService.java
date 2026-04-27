package com.example.shopflow.service;

import com.example.shopflow.entity.Product;
import com.example.shopflow.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public Page<Product> getAllProducts(Pageable pageable) {
        return productRepository.findByActifTrue(pageable);
    }

    public Page<Product> searchProducts(String query, Pageable pageable) {
        if (query == null || query.isBlank()) {
            return getAllProducts(pageable);
        }
        return productRepository.search(query.trim(), pageable);
    }

    public Page<Product> getProductsBySeller(Long sellerId, Pageable pageable) {
        return productRepository.findBySeller(sellerId, pageable);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public void deleteProduct(Long id) {
        Product product = getProductById(id);
        product.setActif(false);
        productRepository.save(product);
    }
}
