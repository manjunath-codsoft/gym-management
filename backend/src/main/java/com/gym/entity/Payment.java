package com.gym.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Payment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "member_id")
    private User member;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subscription_id")
    private Subscription subscription;

    private BigDecimal amount;
    private String paymentMethod; // CASH, CARD, UPI, BANK_TRANSFER
    private String transactionId;
    private String status; // SUCCESS, FAILED, PENDING, REFUNDED
    private String description;
    private LocalDateTime paymentDate;

    @PrePersist
    protected void onCreate() { paymentDate = LocalDateTime.now(); }
}
