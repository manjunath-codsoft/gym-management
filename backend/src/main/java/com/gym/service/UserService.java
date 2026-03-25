package com.gym.service;

import com.gym.entity.User;
import com.gym.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public List<User> getAllMembers() {
        return userRepository.findByRole(User.Role.MEMBER);
    }

    public List<User> getAllTrainers() {
        return userRepository.findByRole(User.Role.TRAINER);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found: " + id));
    }

    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
    }

    public User updateUser(Long id, User updatedUser) {
        User user = getUserById(id);
        if (updatedUser.getFirstName() != null) user.setFirstName(updatedUser.getFirstName());
        if (updatedUser.getLastName() != null) user.setLastName(updatedUser.getLastName());
        if (updatedUser.getPhone() != null) user.setPhone(updatedUser.getPhone());
        if (updatedUser.getAddress() != null) user.setAddress(updatedUser.getAddress());
        if (updatedUser.getWeight() != null) user.setWeight(updatedUser.getWeight());
        if (updatedUser.getHeight() != null) user.setHeight(updatedUser.getHeight());
        if (updatedUser.getAge() != null) user.setAge(updatedUser.getAge());
        if (updatedUser.getBloodGroup() != null) user.setBloodGroup(updatedUser.getBloodGroup());
        if (updatedUser.getEmergencyContact() != null) user.setEmergencyContact(updatedUser.getEmergencyContact());
        return userRepository.save(user);
    }

    public void toggleUserStatus(Long id) {
        User user = getUserById(id);
        user.setActive(!user.isActive());
        userRepository.save(user);
    }

    public void changePassword(Long id, String oldPassword, String newPassword, PasswordEncoder encoder) {
        User user = getUserById(id);
        if (!encoder.matches(oldPassword, user.getPassword())) {
            throw new RuntimeException("Old password is incorrect");
        }
        user.setPassword(encoder.encode(newPassword));
        userRepository.save(user);
    }

    public long countMembers() {
        return userRepository.findByRole(User.Role.MEMBER).size();
    }

    public long countActiveMembers() {
        return userRepository.findByRole(User.Role.MEMBER).stream().filter(User::isActive).count();
    }

    public long countTrainers() {
        return userRepository.findByRole(User.Role.TRAINER).size();
    }
}
