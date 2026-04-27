package com.example.shopflow.config;

import com.example.shopflow.entity.User;
import com.example.shopflow.entity.Product;
import com.example.shopflow.entity.Category;
import com.example.shopflow.repository.UserRepository;
import com.example.shopflow.repository.ProductRepository;
import com.example.shopflow.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Create sample users
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setEmail("admin@shopflow.com");
            admin.setMotDePasse(passwordEncoder.encode("admin123"));
            admin.setPrenom("Admin");
            admin.setNom("User");
            admin.setRole(User.Role.ADMIN);
            admin.setActif(true);
            admin.setDateCreation(LocalDateTime.now());

            User seller = new User();
            seller.setEmail("seller@shopflow.com");
            seller.setMotDePasse(passwordEncoder.encode("seller123"));
            seller.setPrenom("John");
            seller.setNom("Seller");
            seller.setRole(User.Role.SELLER);
            seller.setActif(true);
            seller.setDateCreation(LocalDateTime.now());

            User customer = new User();
            customer.setEmail("customer@shopflow.com");
            customer.setMotDePasse(passwordEncoder.encode("customer123"));
            customer.setPrenom("Jane");
            customer.setNom("Customer");
            customer.setRole(User.Role.CUSTOMER);
            customer.setActif(true);
            customer.setDateCreation(LocalDateTime.now());

            userRepository.saveAll(Arrays.asList(admin, seller, customer));
        }

        // Create sample categories
        if (categoryRepository.count() == 0) {
            Category electronics = new Category();
            electronics.setNom("Electronics");
            electronics.setDescription("Electronic devices and gadgets");

            Category clothing = new Category();
            clothing.setNom("Clothing");
            clothing.setDescription("Fashion and apparel");

            Category books = new Category();
            books.setNom("Books");
            books.setDescription("Books and publications");

            categoryRepository.saveAll(Arrays.asList(electronics, clothing, books));
        }

        // Create sample products
        if (productRepository.count() == 0) {
            User seller = userRepository.findByEmail("seller@shopflow.com").orElseThrow();

            Product laptop = new Product();
            laptop.setNom("Gaming Laptop");
            laptop.setDescription("High-performance gaming laptop with RTX 4070");
            laptop.setPrix(1299.99);
            laptop.setStock(10);
            laptop.setActif(true);
            laptop.setDateCreation(LocalDateTime.now());
            laptop.setSeller(seller);
            laptop.setImages(Arrays.asList(
                "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500",
                "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500"
            ));

            Product smartphone = new Product();
            smartphone.setNom("Smartphone Pro");
            smartphone.setDescription("Latest smartphone with advanced camera system");
            smartphone.setPrix(899.99);
            smartphone.setStock(15);
            smartphone.setActif(true);
            smartphone.setDateCreation(LocalDateTime.now());
            smartphone.setSeller(seller);
            smartphone.setImages(Arrays.asList(
                "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500"
            ));

            Product tshirt = new Product();
            tshirt.setNom("Cotton T-Shirt");
            tshirt.setDescription("Comfortable cotton t-shirt in various colors");
            tshirt.setPrix(19.99);
            tshirt.setStock(50);
            tshirt.setActif(true);
            tshirt.setDateCreation(LocalDateTime.now());
            tshirt.setSeller(seller);
            tshirt.setImages(Arrays.asList(
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
            ));

            Product book = new Product();
            book.setNom("Programming Book");
            book.setDescription("Comprehensive guide to modern programming");
            book.setPrix(49.99);
            book.setStock(25);
            book.setActif(true);
            book.setDateCreation(LocalDateTime.now());
            book.setSeller(seller);
            book.setImages(Arrays.asList(
                "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
            ));

            Product headphones = new Product();
            headphones.setNom("Wireless Headphones");
            headphones.setDescription("Premium wireless headphones with noise cancellation");
            headphones.setPrix(199.99);
            headphones.setPrixPromo(149.99);
            headphones.setStock(8);
            headphones.setActif(true);
            headphones.setDateCreation(LocalDateTime.now());
            headphones.setSeller(seller);
            headphones.setImages(Arrays.asList(
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
            ));

            productRepository.saveAll(Arrays.asList(laptop, smartphone, tshirt, book, headphones));
        }
    }
}