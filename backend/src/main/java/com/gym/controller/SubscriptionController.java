package com.gym.controller;

import com.gym.entity.*;
import com.gym.service.SubscriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/subscriptions")
@RequiredArgsConstructor
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    // Plans
    @GetMapping("/plans")
    public ResponseEntity<List<SubscriptionPlan>> getActivePlans() {
        return ResponseEntity.ok(subscriptionService.getActivePlans());
    }

    @GetMapping("/plans/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<SubscriptionPlan>> getAllPlans() {
        return ResponseEntity.ok(subscriptionService.getAllPlans());
    }

    @PostMapping("/plans")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SubscriptionPlan> createPlan(@RequestBody SubscriptionPlan plan) {
        return ResponseEntity.ok(subscriptionService.createPlan(plan));
    }

    @PutMapping("/plans/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SubscriptionPlan> updatePlan(@PathVariable Long id, @RequestBody SubscriptionPlan plan) {
        return ResponseEntity.ok(subscriptionService.updatePlan(id, plan));
    }

    // Subscriptions
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Subscription> subscribe(@RequestBody Map<String, Object> body) {
        Long memberId = Long.valueOf(body.get("memberId").toString());
        Long planId = Long.valueOf(body.get("planId").toString());
        LocalDate startDate = LocalDate.parse(body.get("startDate").toString());
        BigDecimal amount = body.containsKey("amountPaid") ? new BigDecimal(body.get("amountPaid").toString()) : null;
        String method = body.containsKey("paymentMethod") ? body.get("paymentMethod").toString() : "CASH";
        String txnId = body.containsKey("transactionId") ? body.get("transactionId").toString() : null;
        String notes = body.containsKey("notes") ? body.get("notes").toString() : null;
        return ResponseEntity.ok(subscriptionService.subscribe(memberId, planId, startDate, amount, method, txnId, notes));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Subscription>> getAllSubscriptions() {
        return ResponseEntity.ok(subscriptionService.getAllSubscriptions());
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<Subscription>> getMemberSubscriptions(@PathVariable Long memberId) {
        return ResponseEntity.ok(subscriptionService.getMemberSubscriptions(memberId));
    }

    @GetMapping("/member/{memberId}/active")
    public ResponseEntity<Subscription> getActiveSubscription(@PathVariable Long memberId) {
        return ResponseEntity.ok(subscriptionService.getActiveSubscription(memberId));
    }

    @GetMapping("/expiring")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<List<Subscription>> getExpiring(@RequestParam(defaultValue = "7") int days) {
        return ResponseEntity.ok(subscriptionService.getExpiringSubscriptions(days));
    }

    @PatchMapping("/{id}/cancel")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> cancel(@PathVariable Long id) {
        subscriptionService.cancelSubscription(id);
        return ResponseEntity.ok("Subscription cancelled");
    }
}
