package com.gym.repository;

import com.gym.entity.Subscription;
import com.gym.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {
    List<Subscription> findByMember(User member);
    List<Subscription> findByStatus(Subscription.SubscriptionStatus status);
    Optional<Subscription> findFirstByMemberAndStatusOrderByEndDateDesc(User member, Subscription.SubscriptionStatus status);
    List<Subscription> findByEndDateBetween(LocalDate start, LocalDate end);

    @Query("SELECT s FROM Subscription s WHERE s.endDate < :today AND s.status = 'ACTIVE'")
    List<Subscription> findExpiredSubscriptions(LocalDate today);

    @Query("SELECT COUNT(s) FROM Subscription s WHERE s.status = 'ACTIVE'")
    Long countActiveSubscriptions();
}
