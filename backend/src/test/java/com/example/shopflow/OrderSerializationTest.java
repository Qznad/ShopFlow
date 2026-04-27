package com.example.shopflow;

import com.example.shopflow.entity.Order;
import com.example.shopflow.entity.OrderItem;
import com.example.shopflow.entity.Product;
import com.example.shopflow.entity.User;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class OrderSerializationTest {

    private final ObjectMapper objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());

    @Test
    void serializesOrderItemsWithoutRecursingIntoParentOrder() throws Exception {
        User customer = new User();
        customer.setId(1L);
        customer.setEmail("customer@example.com");
        customer.setPrenom("Jane");
        customer.setNom("Customer");
        customer.setRole(User.Role.CUSTOMER);

        Product product = new Product();
        product.setId(2L);
        product.setNom("Gaming Laptop");
        product.setPrix(1299.99);

        Order order = new Order();
        order.setId(3L);
        order.setCustomer(customer);
        order.setAdresseLivraison("Test address");
        order.setSousTotal(1299.99);
        order.setFraisLivraison(5.0);
        order.setTotalTTC(1304.99);

        OrderItem item = new OrderItem();
        item.setId(4L);
        item.setOrder(order);
        item.setProduct(product);
        item.setQuantite(1);
        item.setPrixUnitaire(1299.99);

        order.getLignes().add(item);

        String json = objectMapper.writeValueAsString(order);

        assertTrue(json.contains("\"orderItems\""));
        assertTrue(json.contains("\"status\""));
        assertTrue(json.contains("\"total\""));
        assertFalse(json.contains("\"order\":"));
    }
}
