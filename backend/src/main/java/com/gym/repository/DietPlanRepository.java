package com.gym.repository;

import com.gym.entity.DietPlan;
import com.gym.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DietPlanRepository extends JpaRepository<DietPlan, Long> {
    List<DietPlan> findByMember(User member);
    List<DietPlan> findByTrainer(User trainer);
    List<DietPlan> findByMemberAndActive(User member, boolean active);
}
