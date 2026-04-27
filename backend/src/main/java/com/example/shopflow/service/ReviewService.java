package com.example.shopflow.service;

import com.example.shopflow.dto.ReviewDTO;
import com.example.shopflow.dto.ReviewRequest;
import com.example.shopflow.entity.Product;
import com.example.shopflow.entity.Review;
import com.example.shopflow.entity.User;
import com.example.shopflow.repository.ProductRepository;
import com.example.shopflow.repository.ReviewRepository;
import com.example.shopflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    public ReviewDTO createReview(ReviewRequest request, Authentication authentication) {
        String email = authentication.getName();
        User customer = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Check if user already reviewed this product
        boolean alreadyReviewed = reviewRepository.findAll().stream()
                .anyMatch(review -> review.getCustomer().getId().equals(customer.getId()) &&
                                   review.getProduct().getId().equals(product.getId()));
        if (alreadyReviewed) {
            throw new RuntimeException("You have already reviewed this product");
        }

        Review review = new Review();
        review.setCustomer(customer);
        review.setProduct(product);
        review.setNote(request.getNote());
        review.setCommentaire(request.getCommentaire());
        review.setApprouve(false); // Reviews need approval

        review = reviewRepository.save(review);
        return mapToDTO(review);
    }

    public Page<ReviewDTO> getProductReviews(Long productId, Pageable pageable) {
        return reviewRepository.findByProductIdAndApprouveTrue(productId, pageable)
                .map(this::mapToDTO);
    }

    public Page<ReviewDTO> getAllReviews(Pageable pageable) {
        return reviewRepository.findAll(pageable).map(this::mapToDTO);
    }

    @Transactional
    public ReviewDTO approveReview(Long reviewId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        review.setApprouve(true);
        review = reviewRepository.save(review);
        return mapToDTO(review);
    }

    @Transactional
    public void deleteReview(Long reviewId, Authentication authentication) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Only the review author or admin can delete
        if (!review.getCustomer().getId().equals(user.getId()) &&
            !user.getRole().equals(User.Role.ADMIN)) {
            throw new RuntimeException("You can only delete your own reviews");
        }

        reviewRepository.delete(review);
    }

    private ReviewDTO mapToDTO(Review review) {
        ReviewDTO dto = new ReviewDTO();
        dto.setId(review.getId());
        dto.setProductId(review.getProduct().getId());
        dto.setNote(review.getNote());
        dto.setCommentaire(review.getCommentaire());
        dto.setDateCreation(review.getDateCreation());
        dto.setApprouve(review.getApprouve());
        dto.setCustomerId(review.getCustomer().getId());
        dto.setCustomerName(review.getCustomer().getPrenom() + " " + review.getCustomer().getNom());
        return dto;
    }
}