package com.example.shopflow.controller;

import com.example.shopflow.dto.OrderCheckoutRequest;
import com.example.shopflow.entity.Order;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.UserRepository;
import com.example.shopflow.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody(required = false) OrderCheckoutRequest request,
                                             Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        String adresseLivraison = request != null && request.getAdresseLivraison() != null
                ? request.getAdresseLivraison()
                : "Default shipping address";
        Order order = orderService.createOrderFromCart(customer, adresseLivraison);
        return ResponseEntity.ok(order);
    }

    @PostMapping("/checkout")
    public ResponseEntity<Order> checkout(@RequestBody(required = false) OrderCheckoutRequest request,
                                          Authentication authentication) {
        return createOrder(request, authentication);
    }

    @GetMapping
    public ResponseEntity<List<Order>> getOrders(Authentication authentication) {
        return getMyOrders(authentication);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrder(@PathVariable Long id, Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        Order order = orderService.getOrderById(id);

        // Check if order belongs to customer or if admin
        if (!order.getCustomer().getId().equals(customer.getId()) && customer.getRole() != User.Role.ADMIN) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(order);
    }

    @GetMapping("/my")
    public ResponseEntity<List<Order>> getMyOrders(Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        List<Order> orders = orderService.getOrdersByCustomer(customer);
        return ResponseEntity.ok(orders);
    }

    @GetMapping("/user")
    public ResponseEntity<List<Order>> getUserOrders(Authentication authentication) {
        return getMyOrders(authentication);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Order> updateOrderStatus(@PathVariable Long id, @RequestParam Order.Status status, Authentication authentication) {
        User user = getCustomerFromAuth(authentication);

        // Only admin or seller can update status
        if (user.getRole() != User.Role.ADMIN && user.getRole() != User.Role.SELLER) {
            return ResponseEntity.status(403).build();
        }

        Order order = orderService.updateOrderStatus(id, status);
        return ResponseEntity.ok(order);
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Order> cancelOrder(@PathVariable Long id, Authentication authentication) {
        User customer = getCustomerFromAuth(authentication);
        Order order = orderService.cancelOrder(customer, id);
        return ResponseEntity.ok(order);
    }

    private User getCustomerFromAuth(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}
