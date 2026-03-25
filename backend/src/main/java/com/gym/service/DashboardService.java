package com.gym.service;

import com.gym.dto.DashboardStatsDto;
import com.gym.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserService userService;
    private final SubscriptionService subscriptionService;
    private final AttendanceService attendanceService;
    private final PaymentRepository paymentRepository;

    public DashboardStatsDto getStats() {
        LocalDate now = LocalDate.now();
        return DashboardStatsDto.builder()
                .totalMembers(userService.countMembers())
                .activeMembers(userService.countActiveMembers())
                .totalTrainers(userService.countTrainers())
                .activeSubscriptions(subscriptionService.countActiveSubscriptions())
                .todayAttendance(attendanceService.countTodayAttendance())
                .monthlyRevenue(paymentRepository.sumRevenueByMonth(now.getMonthValue(), now.getYear()))
                .yearlyRevenue(paymentRepository.sumRevenueByYear(now.getYear()))
                .expiringSubscriptions((long) subscriptionService.getExpiringSubscriptions(7).size())
                .build();
    }
}
