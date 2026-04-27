package com.example.shopflow.service;

import com.example.shopflow.entity.Cart;
import com.example.shopflow.entity.CartItem;
import com.example.shopflow.entity.Product;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.CartRepository;
import com.example.shopflow.repository.ProductRepository;
import com.example.shopflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public Cart getCartByCustomer(User customer) {
        return cartRepository.findByCustomerId(customer.getId())
                .orElseGet(() -> createCartForCustomer(customer));
    }

    private Cart createCartForCustomer(User customer) {
        Cart cart = new Cart();
        cart.setCustomer(customer);
        return cartRepository.save(cart);
    }

    @Transactional
    public CartItem addItemToCart(User customer, Long productId, Integer quantity) {
        Cart cart = getCartByCustomer(customer);
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Check if item already exists
        CartItem existingItem = cart.getLignes().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst()
                .orElse(null);

        if (existingItem != null) {
            existingItem.setQuantite(existingItem.getQuantite() + quantity);
            return existingItem;
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setQuantite(quantity);
            cart.getLignes().add(newItem);
            cartRepository.save(cart);
            return newItem;
        }
    }

    @Transactional
    public void removeItemFromCart(User customer, Long itemId) {
        Cart cart = getCartByCustomer(customer);
        cart.getLignes().removeIf(item -> item.getId().equals(itemId));
        cartRepository.save(cart);
    }

    @Transactional
    public CartItem updateItemQuantity(User customer, Long itemId, Integer quantity) {
        Cart cart = getCartByCustomer(customer);
        CartItem item = cart.getLignes().stream()
                .filter(i -> i.getId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        item.setQuantite(quantity);
        cartRepository.save(cart);
        return item;
    }
}