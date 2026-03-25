package com.gym.repository;

import com.gym.entity.Payment;
import com.gym.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByMember(User member);
    List<Payment> findByStatus(String status);
    List<Payment> findByPaymentDateBetween(LocalDateTime start, LocalDateTime end);

    @Query("SELECT COALESCE(SUM(p.amount),0) FROM Payment p WHERE p.status='SUCCESS' AND MONTH(p.paymentDate)=:month AND YEAR(p.paymentDate)=:year")
    BigDecimal sumRevenueByMonth(int month, int year);

    @Query("SELECT COALESCE(SUM(p.amount),0) FROM Payment p WHERE p.status='SUCCESS' AND YEAR(p.paymentDate)=:year")
    BigDecimal sumRevenueByYear(int year);
}
