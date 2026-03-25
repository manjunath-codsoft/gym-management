package com.gym.dto;

import com.gym.entity.User;
import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

// ===== AUTH DTOs =====
public class AuthDto {

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class LoginRequest {
        @NotBlank @Email
        private String email;
        @NotBlank
        private String password;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class LoginResponse {
        private String token;
        private String email;
        private String firstName;
        private String lastName;
        private String role;
        private Long userId;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class RegisterRequest {
        @NotBlank @Email
        private String email;
        @NotBlank @Size(min = 6)
        private String password;
        @NotBlank
        private String firstName;
        @NotBlank
        private String lastName;
        private String phone;
        private String gender;
        private Integer age;
        private Double weight;
        private Double height;
        private String bloodGroup;
        private String emergencyContact;
        private String address;
        private User.Role role;
    }
}

// ===== USER DTO =====
@Data @NoArgsConstructor @AllArgsConstructor @Builder
class UserDto {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private String phone;
    private String address;
    private Double weight;
    private Double height;
    private Integer age;
    private String gender;
    private String bloodGroup;
    private String emergencyContact;
    private String role;
    private boolean active;
    private LocalDateTime createdAt;
}

// ===== SUBSCRIPTION PLAN DTO =====
@Data @NoArgsConstructor @AllArgsConstructor @Builder
class SubscriptionPlanDto {
    private Long id;
    private String name;
    private String description;
    private String planType;
    private Integer durationDays;
    private BigDecimal price;
    private BigDecimal discountedPrice;
    private boolean active;
    private String features;
}

// ===== SUBSCRIPTION DTO =====
@Data @NoArgsConstructor @AllArgsConstructor @Builder
class SubscriptionDto {
    private Long id;
    private Long memberId;
    private String memberName;
    private String memberEmail;
    private Long planId;
    private String planName;
    private String planType;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal amountPaid;
    private String paymentStatus;
    private String status;
    private String transactionId;
    private String paymentMethod;
    private String notes;
    private LocalDateTime createdAt;
}

@Data @NoArgsConstructor @AllArgsConstructor
class SubscriptionRequest {
    @NotNull private Long memberId;
    @NotNull private Long planId;
    @NotNull private LocalDate startDate;
    private BigDecimal amountPaid;
    private String paymentMethod;
    private String transactionId;
    private String notes;
}
