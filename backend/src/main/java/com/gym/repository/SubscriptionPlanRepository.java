package com.gym.repository;

import com.gym.entity.SubscriptionPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SubscriptionPlanRepository extends JpaRepository<SubscriptionPlan, Long> {
    List<SubscriptionPlan> findByActive(boolean active);
    List<SubscriptionPlan> findByPlanType(SubscriptionPlan.PlanType planType);
}
