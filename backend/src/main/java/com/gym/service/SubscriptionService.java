package com.gym.service;

import com.gym.entity.*;
import com.gym.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final SubscriptionPlanRepository planRepository;
    private final UserRepository userRepository;
    private final PaymentRepository paymentRepository;

    public List<SubscriptionPlan> getAllPlans() { return planRepository.findAll(); }
    public List<SubscriptionPlan> getActivePlans() { return planRepository.findByActive(true); }

    public SubscriptionPlan createPlan(SubscriptionPlan plan) {
        return planRepository.save(plan);
    }

    public SubscriptionPlan updatePlan(Long id, SubscriptionPlan updated) {
        SubscriptionPlan plan = planRepository.findById(id).orElseThrow();
        plan.setName(updated.getName());
        plan.setDescription(updated.getDescription());
        plan.setPlanType(updated.getPlanType());
        plan.setDurationDays(updated.getDurationDays());
        plan.setPrice(updated.getPrice());
        plan.setDiscountedPrice(updated.getDiscountedPrice());
        plan.setFeatures(updated.getFeatures());
        plan.setActive(updated.isActive());
        return planRepository.save(plan);
    }

    public Subscription subscribe(Long memberId, Long planId, LocalDate startDate,
                                   BigDecimal amountPaid, String paymentMethod, String txnId, String notes) {
        User member = userRepository.findById(memberId).orElseThrow();
        SubscriptionPlan plan = planRepository.findById(planId).orElseThrow();
        LocalDate endDate = startDate.plusDays(plan.getDurationDays());

        Subscription subscription = Subscription.builder()
                .member(member)
                .plan(plan)
                .startDate(startDate)
                .endDate(endDate)
                .amountPaid(amountPaid != null ? amountPaid : plan.getPrice())
                .paymentStatus(Subscription.PaymentStatus.PAID)
                .status(Subscription.SubscriptionStatus.ACTIVE)
                .transactionId(txnId)
                .paymentMethod(paymentMethod)
                .notes(notes)
                .build();

        Subscription saved = subscriptionRepository.save(subscription);

        // Record payment
        Payment payment = Payment.builder()
                .member(member)
                .subscription(saved)
                .amount(saved.getAmountPaid())
                .paymentMethod(paymentMethod)
                .transactionId(txnId)
                .status("SUCCESS")
                .description("Subscription: " + plan.getName())
                .build();
        paymentRepository.save(payment);

        return saved;
    }

    public List<Subscription> getMemberSubscriptions(Long memberId) {
        User member = userRepository.findById(memberId).orElseThrow();
        return subscriptionRepository.findByMember(member);
    }

    public Subscription getActiveSubscription(Long memberId) {
        User member = userRepository.findById(memberId).orElseThrow();
        return subscriptionRepository
                .findFirstByMemberAndStatusOrderByEndDateDesc(member, Subscription.SubscriptionStatus.ACTIVE)
                .orElse(null);
    }

    public List<Subscription> getAllSubscriptions() { return subscriptionRepository.findAll(); }

    public List<Subscription> getExpiringSubscriptions(int days) {
        LocalDate today = LocalDate.now();
        return subscriptionRepository.findByEndDateBetween(today, today.plusDays(days));
    }

    public void cancelSubscription(Long id) {
        Subscription sub = subscriptionRepository.findById(id).orElseThrow();
        sub.setStatus(Subscription.SubscriptionStatus.CANCELLED);
        subscriptionRepository.save(sub);
    }

    public long countActiveSubscriptions() {
        return subscriptionRepository.countActiveSubscriptions();
    }

    @Scheduled(cron = "0 0 1 * * *") // daily at 1 AM
    public void expireSubscriptions() {
        List<Subscription> expired = subscriptionRepository.findExpiredSubscriptions(LocalDate.now());
        expired.forEach(s -> s.setStatus(Subscription.SubscriptionStatus.EXPIRED));
        subscriptionRepository.saveAll(expired);
    }
}
