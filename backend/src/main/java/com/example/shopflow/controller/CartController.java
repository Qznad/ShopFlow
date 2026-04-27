package com.example.shopflow.controller;

import com.example.shopflow.dto.CartItemRequest;
import com.example.shopflow.entity.Cart;
import com.example.shopflow.entity.CartItem;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.UserRepository;
import com.example.shopflow.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;
    private final UserRepository userRepository;

    @GetMapping
    public Cart getCart(Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        return cartService.getCartByCustomer(customer);
    }

    @GetMapping("/items")
    public List<CartItem> getCartItems(Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        return cartService.getCartByCustomer(customer).getLignes();
    }

    @PostMapping("/items")
    public Cart addItem(@RequestBody CartItemRequest request, Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        cartService.addItemToCart(customer, request.getProductId(), request.getQuantite());
        return cartService.getCartByCustomer(customer);
    }

    @PutMapping("/items/{itemId}")
    public Cart updateQuantity(@PathVariable Long itemId,
                               @RequestBody Map<String, Integer> body,
                               Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        cartService.updateItemQuantity(customer, itemId, body.get("quantite"));
        return cartService.getCartByCustomer(customer);
    }

    @PutMapping("/items/{itemId}/quantity")
    public Cart updateQuantityAlias(@PathVariable Long itemId,
                                    @RequestBody Map<String, Integer> body,
                                    Authentication authentication) {
        return updateQuantity(itemId, body, authentication);
    }

    @DeleteMapping("/items/{itemId}")
    public void removeItem(@PathVariable Long itemId, Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        cartService.removeItemFromCart(customer, itemId);
    }

    private User getCustomerFromAuth(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
