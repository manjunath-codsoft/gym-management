package com.gym.repository;

import com.gym.entity.WorkoutRoutine;
import com.gym.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface WorkoutRoutineRepository extends JpaRepository<WorkoutRoutine, Long> {
    List<WorkoutRoutine> findByMember(User member);
    List<WorkoutRoutine> findByTrainer(User trainer);
    List<WorkoutRoutine> findByMemberAndActive(User member, boolean active);
}
