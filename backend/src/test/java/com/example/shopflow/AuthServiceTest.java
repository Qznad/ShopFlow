package com.example.shopflow;

import com.example.shopflow.dto.RegisterRequest;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.UserRepository;
import com.example.shopflow.service.AuthService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@SpringBootTest
public class AuthServiceTest {

    @Autowired
    private AuthService authService;

    @MockBean
    private UserRepository userRepository;

    @MockBean
    private PasswordEncoder passwordEncoder;

    @Test
    public void testRegister() {
        // Given
        RegisterRequest request = new RegisterRequest();
        request.setEmail("test@example.com");
        request.setMotDePasse("password");
        request.setPrenom("John");
        request.setNom("Doe");
        request.setRole("CUSTOMER");

        User user = new User();
        user.setId(1L);
        user.setEmail("test@example.com");
        user.setMotDePasse("encodedPassword");
        user.setRole(User.Role.CUSTOMER);

        when(userRepository.existsByEmail("test@example.com")).thenReturn(false);
        when(passwordEncoder.encode("password")).thenReturn("encodedPassword");
        when(userRepository.save(any(User.class))).thenReturn(user);

        // When
        var response = authService.register(request);

        // Then
        assertNotNull(response);
        assertNotNull(response.getAccessToken());
        assertNotNull(response.getRefreshToken());
        assertTrue(response.getAccessToken().length() > 0);
        assertTrue(response.getRefreshToken().length() > 0);
    }
}