package com.gym.service;

import com.gym.entity.*;
import com.gym.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkoutRoutineService {

    private final WorkoutRoutineRepository routineRepository;
    private final UserRepository userRepository;

    public WorkoutRoutine createRoutine(WorkoutRoutine routine, Long trainerId, Long memberId) {
        if (trainerId != null) routine.setTrainer(userRepository.findById(trainerId).orElseThrow());
        if (memberId != null) routine.setMember(userRepository.findById(memberId).orElseThrow());
        if (routine.getExercises() != null) routine.getExercises().forEach(e -> e.setRoutine(routine));
        return routineRepository.save(routine);
    }

    public WorkoutRoutine updateRoutine(Long id, WorkoutRoutine updated) {
        WorkoutRoutine routine = routineRepository.findById(id).orElseThrow();
        routine.setTitle(updated.getTitle());
        routine.setDescription(updated.getDescription());
        routine.setDifficulty(updated.getDifficulty());
        routine.setGoal(updated.getGoal());
        routine.setDurationWeeks(updated.getDurationWeeks());
        routine.setActive(updated.isActive());
        return routineRepository.save(routine);
    }

    public List<WorkoutRoutine> getMemberRoutines(Long memberId) {
        User member = userRepository.findById(memberId).orElseThrow();
        return routineRepository.findByMember(member);
    }

    public List<WorkoutRoutine> getTrainerRoutines(Long trainerId) {
        User trainer = userRepository.findById(trainerId).orElseThrow();
        return routineRepository.findByTrainer(trainer);
    }

    public List<WorkoutRoutine> getAllRoutines() { return routineRepository.findAll(); }

    public WorkoutRoutine getRoutineById(Long id) {
        return routineRepository.findById(id).orElseThrow(() -> new RuntimeException("Routine not found"));
    }

    public void deleteRoutine(Long id) { routineRepository.deleteById(id); }

    public WorkoutRoutine assignToMember(Long routineId, Long memberId) {
        WorkoutRoutine routine = getRoutineById(routineId);
        routine.setMember(userRepository.findById(memberId).orElseThrow());
        return routineRepository.save(routine);
    }
}
