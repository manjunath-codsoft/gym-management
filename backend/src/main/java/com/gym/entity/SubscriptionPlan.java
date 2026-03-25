package com.gym.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "subscription_plans")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class SubscriptionPlan {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String description;

    @Enumerated(EnumType.STRING)
    private PlanType planType;

    private Integer durationDays;

    @Column(nullable = false)
    private BigDecimal price;

    private BigDecimal discountedPrice;
    private boolean active = true;
    private String features; // comma-separated

    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() { createdAt = LocalDateTime.now(); }

    public enum PlanType { MONTHLY, QUARTERLY, HALF_YEARLY, YEARLY, CUSTOM }
}
