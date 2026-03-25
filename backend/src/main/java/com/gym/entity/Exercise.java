package com.gym.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "exercises")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Exercise {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "routine_id")
    private WorkoutRoutine routine;

    private String name;
    private String description;
    private String muscleGroup; // CHEST, BACK, LEGS, SHOULDERS, ARMS, CORE, FULL_BODY
    private String category; // STRENGTH, CARDIO, FLEXIBILITY, BALANCE
    private Integer sets;
    private Integer reps;
    private Integer durationSeconds;
    private Double weight;
    private String unit; // KG, LBS, BODYWEIGHT
    private Integer restSeconds;
    private Integer dayOfWeek; // 1-7
    private Integer orderInDay;
    private String videoUrl;
    private String instructions;
}
