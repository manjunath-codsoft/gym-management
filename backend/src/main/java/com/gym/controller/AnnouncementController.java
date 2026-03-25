package com.gym.controller;

import com.gym.entity.Announcement;
import com.gym.repository.AnnouncementRepository;
import com.gym.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/announcements")
@RequiredArgsConstructor
public class AnnouncementController {

    private final AnnouncementRepository announcementRepository;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<Announcement>> getActive() {
        return ResponseEntity.ok(announcementRepository.findActiveAnnouncements(LocalDateTime.now()));
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Announcement>> getAll() {
        return ResponseEntity.ok(announcementRepository.findAll());
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Announcement> create(@RequestBody Announcement announcement,
                                                Authentication auth) {
        announcement.setCreatedBy(userService.getUserByEmail(auth.getName()));
        return ResponseEntity.ok(announcementRepository.save(announcement));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Announcement> update(@PathVariable Long id, @RequestBody Announcement updated) {
        Announcement a = announcementRepository.findById(id).orElseThrow();
        a.setTitle(updated.getTitle());
        a.setContent(updated.getContent());
        a.setTargetAudience(updated.getTargetAudience());
        a.setActive(updated.isActive());
        a.setExpiresAt(updated.getExpiresAt());
        return ResponseEntity.ok(announcementRepository.save(a));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        announcementRepository.deleteById(id);
        return ResponseEntity.ok("Deleted");
    }
}
