package com.gym.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class DietPlanDto {
    private Long id;
    private String title;
    private String description;
    private String goal;
    private Long trainerId;
    private String trainerName;
    private Long memberId;
    private String memberName;
    private Integer totalCalories;
    private Double protein;
    private Double carbs;
    private Double fats;
    private boolean active;
    private List<MealDto> meals;
    private LocalDateTime createdAt;
}

@Data @NoArgsConstructor @AllArgsConstructor @Builder
class MealDto {
    private Long id;
    private String mealType;
    private String name;
    private String description;
    private String foodItems;
    private Integer calories;
    private Double protein;
    private Double carbs;
    private Double fats;
    private String timing;
    private Integer dayOfWeek;
}

@Data @NoArgsConstructor @AllArgsConstructor @Builder
class WorkoutRoutineDto {
    private Long id;
    private String title;
    private String description;
    private String difficulty;
    private String goal;
    private Long trainerId;
    private String trainerName;
    private Long memberId;
    private String memberName;
    private Integer durationWeeks;
    private boolean active;
    private List<ExerciseDto> exercises;
    private LocalDateTime createdAt;
}

@Data @NoArgsConstructor @AllArgsConstructor @Builder
class ExerciseDto {
    private Long id;
    private String name;
    private String description;
    private String muscleGroup;
    private String category;
    private Integer sets;
    private Integer reps;
    private Integer durationSeconds;
    private Double weight;
    private String unit;
    private Integer restSeconds;
    private Integer dayOfWeek;
    private Integer orderInDay;
    private String videoUrl;
    private String instructions;
}
