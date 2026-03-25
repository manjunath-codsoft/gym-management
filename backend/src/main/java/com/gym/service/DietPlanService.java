package com.gym.service;

import com.gym.entity.*;
import com.gym.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DietPlanService {

    private final DietPlanRepository dietPlanRepository;
    private final UserRepository userRepository;

    public DietPlan createDietPlan(DietPlan plan, Long trainerId, Long memberId) {
        if (trainerId != null) plan.setTrainer(userRepository.findById(trainerId).orElseThrow());
        if (memberId != null) plan.setMember(userRepository.findById(memberId).orElseThrow());
        if (plan.getMeals() != null) plan.getMeals().forEach(m -> m.setDietPlan(plan));
        return dietPlanRepository.save(plan);
    }

    public DietPlan updateDietPlan(Long id, DietPlan updated) {
        DietPlan plan = dietPlanRepository.findById(id).orElseThrow();
        plan.setTitle(updated.getTitle());
        plan.setDescription(updated.getDescription());
        plan.setGoal(updated.getGoal());
        plan.setTotalCalories(updated.getTotalCalories());
        plan.setProtein(updated.getProtein());
        plan.setCarbs(updated.getCarbs());
        plan.setFats(updated.getFats());
        plan.setActive(updated.isActive());
        return dietPlanRepository.save(plan);
    }

    public List<DietPlan> getMemberDietPlans(Long memberId) {
        User member = userRepository.findById(memberId).orElseThrow();
        return dietPlanRepository.findByMember(member);
    }

    public List<DietPlan> getTrainerDietPlans(Long trainerId) {
        User trainer = userRepository.findById(trainerId).orElseThrow();
        return dietPlanRepository.findByTrainer(trainer);
    }

    public List<DietPlan> getAllDietPlans() { return dietPlanRepository.findAll(); }

    public DietPlan getDietPlanById(Long id) {
        return dietPlanRepository.findById(id).orElseThrow(() -> new RuntimeException("Diet plan not found"));
    }

    public void deleteDietPlan(Long id) { dietPlanRepository.deleteById(id); }

    public DietPlan assignToMember(Long planId, Long memberId) {
        DietPlan plan = getDietPlanById(planId);
        plan.setMember(userRepository.findById(memberId).orElseThrow());
        return dietPlanRepository.save(plan);
    }
}
