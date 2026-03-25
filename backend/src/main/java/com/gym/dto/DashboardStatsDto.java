package com.gym.dto;

import lombok.*;
import java.math.BigDecimal;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardStatsDto {
    private Long totalMembers;
    private Long activeMembers;
    private Long totalTrainers;
    private Long activeSubscriptions;
    private Long todayAttendance;
    private BigDecimal monthlyRevenue;
    private BigDecimal yearlyRevenue;
    private Long expiringSubscriptions; // expiring in 7 days
    private Long newMembersThisMonth;
}
