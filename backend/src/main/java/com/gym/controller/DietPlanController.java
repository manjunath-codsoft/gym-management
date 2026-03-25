package com.gym.controller;

import com.gym.entity.DietPlan;
import com.gym.service.DietPlanService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/diet-plans")
@RequiredArgsConstructor
public class DietPlanController {

    private final DietPlanService dietPlanService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<DietPlan>> getAllDietPlans() {
        return ResponseEntity.ok(dietPlanService.getAllDietPlans());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DietPlan> getDietPlanById(@PathVariable Long id) {
        return ResponseEntity.ok(dietPlanService.getDietPlanById(id));
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<DietPlan>> getMemberDietPlans(@PathVariable Long memberId) {
        return ResponseEntity.ok(dietPlanService.getMemberDietPlans(memberId));
    }

    @GetMapping("/trainer/{trainerId}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<List<DietPlan>> getTrainerDietPlans(@PathVariable Long trainerId) {
        return ResponseEntity.ok(dietPlanService.getTrainerDietPlans(trainerId));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<DietPlan> createDietPlan(@RequestBody DietPlan plan,
            @RequestParam(required = false) Long trainerId,
            @RequestParam(required = false) Long memberId) {
        return ResponseEntity.ok(dietPlanService.createDietPlan(plan, trainerId, memberId));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<DietPlan> updateDietPlan(@PathVariable Long id, @RequestBody DietPlan plan) {
        return ResponseEntity.ok(dietPlanService.updateDietPlan(id, plan));
    }

    @PatchMapping("/{planId}/assign/{memberId}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<DietPlan> assignToMember(@PathVariable Long planId, @PathVariable Long memberId) {
        return ResponseEntity.ok(dietPlanService.assignToMember(planId, memberId));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<?> deleteDietPlan(@PathVariable Long id) {
        dietPlanService.deleteDietPlan(id);
        return ResponseEntity.ok("Diet plan deleted");
    }
}
