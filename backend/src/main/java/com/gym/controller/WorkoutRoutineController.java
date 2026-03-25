package com.gym.controller;

import com.gym.entity.WorkoutRoutine;
import com.gym.service.WorkoutRoutineService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/workout-routines")
@RequiredArgsConstructor
public class WorkoutRoutineController {

    private final WorkoutRoutineService routineService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<WorkoutRoutine>> getAllRoutines() {
        return ResponseEntity.ok(routineService.getAllRoutines());
    }

    @GetMapping("/{id}")
    public ResponseEntity<WorkoutRoutine> getRoutineById(@PathVariable Long id) {
        return ResponseEntity.ok(routineService.getRoutineById(id));
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<WorkoutRoutine>> getMemberRoutines(@PathVariable Long memberId) {
        return ResponseEntity.ok(routineService.getMemberRoutines(memberId));
    }

    @GetMapping("/trainer/{trainerId}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<List<WorkoutRoutine>> getTrainerRoutines(@PathVariable Long trainerId) {
        return ResponseEntity.ok(routineService.getTrainerRoutines(trainerId));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<WorkoutRoutine> createRoutine(@RequestBody WorkoutRoutine routine,
            @RequestParam(required = false) Long trainerId,
            @RequestParam(required = false) Long memberId) {
        return ResponseEntity.ok(routineService.createRoutine(routine, trainerId, memberId));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<WorkoutRoutine> updateRoutine(@PathVariable Long id, @RequestBody WorkoutRoutine routine) {
        return ResponseEntity.ok(routineService.updateRoutine(id, routine));
    }

    @PatchMapping("/{routineId}/assign/{memberId}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<WorkoutRoutine> assignToMember(@PathVariable Long routineId, @PathVariable Long memberId) {
        return ResponseEntity.ok(routineService.assignToMember(routineId, memberId));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','TRAINER')")
    public ResponseEntity<?> deleteRoutine(@PathVariable Long id) {
        routineService.deleteRoutine(id);
        return ResponseEntity.ok("Routine deleted");
    }
}
