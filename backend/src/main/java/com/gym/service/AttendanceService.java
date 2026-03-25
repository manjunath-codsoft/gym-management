package com.gym.service;

import com.gym.entity.*;
import com.gym.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;

    public Attendance checkIn(Long memberId) {
        User member = userRepository.findById(memberId).orElseThrow();
        LocalDate today = LocalDate.now();
        if (attendanceRepository.findByMemberAndDate(member, today).isPresent()) {
            throw new RuntimeException("Already checked in today");
        }
        Attendance attendance = Attendance.builder()
                .member(member)
                .date(today)
                .checkIn(LocalTime.now())
                .build();
        return attendanceRepository.save(attendance);
    }

    public Attendance checkOut(Long memberId) {
        User member = userRepository.findById(memberId).orElseThrow();
        Attendance attendance = attendanceRepository
                .findByMemberAndDate(member, LocalDate.now())
                .orElseThrow(() -> new RuntimeException("No check-in found for today"));
        attendance.setCheckOut(LocalTime.now());
        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getMemberAttendance(Long memberId) {
        User member = userRepository.findById(memberId).orElseThrow();
        return attendanceRepository.findByMember(member);
    }

    public List<Attendance> getMemberAttendanceByRange(Long memberId, LocalDate start, LocalDate end) {
        User member = userRepository.findById(memberId).orElseThrow();
        return attendanceRepository.findByMemberAndDateBetween(member, start, end);
    }

    public List<Attendance> getTodayAttendance() {
        return attendanceRepository.findByDate(LocalDate.now());
    }

    public long countTodayAttendance() {
        return attendanceRepository.countByDate(LocalDate.now());
    }
}
