package com.gym.config;

import com.gym.entity.*;
import com.gym.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SubscriptionPlanRepository planRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedUsers();
        seedPlans();
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;

        userRepository.save(User.builder()
                .email("admin@gym.com").password(passwordEncoder.encode("admin123"))
                .firstName("Admin").lastName("User").phone("9999999999")
                .role(User.Role.ADMIN).active(true).build());

        userRepository.save(User.builder()
                .email("trainer@gym.com").password(passwordEncoder.encode("trainer123"))
                .firstName("John").lastName("Trainer").phone("8888888888")
                .role(User.Role.TRAINER).active(true).age(28).gender("MALE").build());

        userRepository.save(User.builder()
                .email("member@gym.com").password(passwordEncoder.encode("member123"))
                .firstName("Jane").lastName("Member").phone("7777777777")
                .role(User.Role.MEMBER).active(true).age(25).gender("FEMALE")
                .weight(60.0).height(165.0).bloodGroup("B+").build());

        userRepository.save(User.builder()
                .email("alice@gym.com").password(passwordEncoder.encode("alice123"))
                .firstName("Alice").lastName("Smith").phone("6666666666")
                .role(User.Role.MEMBER).active(true).age(30).gender("FEMALE")
                .weight(55.0).height(160.0).bloodGroup("O+").build());
    }

    private void seedPlans() {
        if (planRepository.count() > 0) return;

        planRepository.save(SubscriptionPlan.builder()
                .name("Monthly Basic").description("Access to all gym equipment")
                .planType(SubscriptionPlan.PlanType.MONTHLY).durationDays(30)
                .price(new BigDecimal("999")).active(true)
                .features("Gym Access,Locker Room,Free WiFi").build());

        planRepository.save(SubscriptionPlan.builder()
                .name("Quarterly Plus").description("3 months with trainer support")
                .planType(SubscriptionPlan.PlanType.QUARTERLY).durationDays(90)
                .price(new BigDecimal("2499")).discountedPrice(new BigDecimal("2199")).active(true)
                .features("Gym Access,Locker Room,Free WiFi,1 Trainer Session/Week,Diet Plan").build());

        planRepository.save(SubscriptionPlan.builder()
                .name("Half Yearly").description("6 months premium membership")
                .planType(SubscriptionPlan.PlanType.HALF_YEARLY).durationDays(180)
                .price(new BigDecimal("4499")).discountedPrice(new BigDecimal("3999")).active(true)
                .features("Gym Access,Locker Room,Free WiFi,2 Trainer Sessions/Week,Diet Plan,Workout Plan").build());

        planRepository.save(SubscriptionPlan.builder()
                .name("Annual Elite").description("Full year premium with all features")
                .planType(SubscriptionPlan.PlanType.YEARLY).durationDays(365)
                .price(new BigDecimal("7999")).discountedPrice(new BigDecimal("6999")).active(true)
                .features("Gym Access,Locker Room,Free WiFi,Unlimited Trainer Sessions,Diet Plan,Workout Plan,Body Assessment,Guest Passes").build());
    }
}
