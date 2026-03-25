package com.gym.repository;

import com.gym.entity.Attendance;
import com.gym.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByMember(User member);
    List<Attendance> findByMemberAndDateBetween(User member, LocalDate start, LocalDate end);
    Optional<Attendance> findByMemberAndDate(User member, LocalDate date);
    List<Attendance> findByDate(LocalDate date);

    @Query("SELECT COUNT(a) FROM Attendance a WHERE a.date = :date")
    Long countByDate(LocalDate date);

    @Query("SELECT COUNT(DISTINCT a.member) FROM Attendance a WHERE MONTH(a.date) = :month AND YEAR(a.date) = :year")
    Long countUniqueVisitorsByMonth(int month, int year);
}
