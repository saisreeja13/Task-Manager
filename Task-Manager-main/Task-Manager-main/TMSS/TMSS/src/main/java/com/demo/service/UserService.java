package com.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.demo.dao.UserRepository;
import com.demo.model.User;

@Service
public class UserService implements UserServiceIF {

    @Autowired private UserRepository userRepository;
    @Autowired private EmailService emailService;
    @Autowired private OTPService otpService;
    @Autowired private PasswordEncoder passwordEncoder;

    public String send(User user) {
        otpService.sendOTP(user.getEmail());
        return "OTP sent to your email";
    }

    public void registerUser(User user) {
        userRepository.save(user);
        String text = "Hi " + user.getUsername() + ",\n\n"
                + "Welcome to TaskManagement – we're thrilled to have you on board!\n\n"
                + "You’ve successfully registered.\n\n"
                + "Best,\nTaskManagement Team\n📬 support@taskmanagement.com";
        String subject = "Welcome to TaskManagement – Let's Get Things Done!";
        emailService.sendEmail(user.getEmail(), subject, text);
    }

    public void resetPassword(String email, String newPassword) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    public User authenticateUser(String username, String password) {
        User user = userRepository.findByUsername(username);
        if (user != null && passwordEncoder.matches(password, user.getPassword())) {
            return user;
        }
        return null;
    }

    public User getUserById(Long userId) {
        return userRepository.findById(userId).orElse(null);
    }

    public boolean emailExists(String email) {
        return userRepository.findByEmail(email).isPresent();
    }

    public void saveUser(User user) {
        userRepository.save(user);
    }
}
