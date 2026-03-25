package com.gym.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "meals")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Meal {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "diet_plan_id")
    private DietPlan dietPlan;

    private String mealType; // BREAKFAST, LUNCH, DINNER, SNACK, PRE_WORKOUT, POST_WORKOUT
    private String name;
    private String description;
    private String foodItems;
    private Integer calories;
    private Double protein;
    private Double carbs;
    private Double fats;
    private String timing;
    private Integer dayOfWeek; // 1-7 (Mon-Sun), null = every day
}
