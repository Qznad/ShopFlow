package com.example.shopflow.service;

import com.example.shopflow.entity.*;
import com.example.shopflow.repository.CartRepository;
import com.example.shopflow.repository.OrderRepository;
import com.example.shopflow.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;

    @Transactional
    public Order createOrderFromCart(User customer, String adresseLivraison) {
        Cart cart = cartRepository.findByCustomerId(customer.getId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        if (cart.getLignes().isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        // Check stock availability
        for (CartItem item : cart.getLignes()) {
            Product product = item.getProduct();
            if (product.getStock() < item.getQuantite()) {
                throw new RuntimeException("Insufficient stock for product: " + product.getNom());
            }
        }

        // Create order
        Order order = new Order();
        order.setCustomer(customer);
        order.setAdresseLivraison(adresseLivraison);
        order.setNumeroCommande("ORD-" + System.currentTimeMillis() + "-" + UUID.randomUUID().toString().substring(0, 5).toUpperCase());

        double sousTotal = 0;
        for (CartItem item : cart.getLignes()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(item.getProduct());
            orderItem.setVariant(item.getVariant());
            orderItem.setQuantite(item.getQuantite());
            orderItem.setPrixUnitaire(item.getProduct().getPrix());

            order.getLignes().add(orderItem);
            sousTotal += item.getQuantite() * item.getProduct().getPrix();
        }

        order.setSousTotal(sousTotal);
        order.setFraisLivraison(5.0); // Fixed shipping cost
        order.setTotalTTC(sousTotal + order.getFraisLivraison());

        // Update stock
        for (CartItem item : cart.getLignes()) {
            Product product = item.getProduct();
            product.setStock(product.getStock() - item.getQuantite());
            productRepository.save(product);
        }

        // Clear cart
        cart.getLignes().clear();
        cartRepository.save(cart);

        return orderRepository.save(order);
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    public List<Order> getOrdersByCustomer(User customer) {
        return orderRepository.findByCustomerId(customer.getId());
    }

    @Transactional
    public Order updateOrderStatus(Long orderId, Order.Status newStatus) {
        Order order = getOrderById(orderId);
        order.setStatut(newStatus);
        return orderRepository.save(order);
    }

    @Transactional
    public Order cancelOrder(User customer, Long orderId) {
        Order order = getOrderById(orderId);

        if (!order.getCustomer().getId().equals(customer.getId())) {
            throw new RuntimeException("Access denied");
        }

        if (order.getStatut() != Order.Status.PENDING && order.getStatut() != Order.Status.PAID) {
            throw new RuntimeException("Order cannot be cancelled");
        }

        // Restore stock
        for (OrderItem item : order.getLignes()) {
            Product product = item.getProduct();
            product.setStock(product.getStock() + item.getQuantite());
            productRepository.save(product);
        }

        order.setStatut(Order.Status.CANCELLED);
        return orderRepository.save(order);
    }
}