package com.demo.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.demo.model.RegisterRequest;
import com.demo.model.ResetPasswordRequest;
import com.demo.model.User;
import com.demo.service.EmailService;
import com.demo.service.OTPService;
import com.demo.service.UserService;


@RestController
@RequestMapping("/api/v1/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserAuthController {

    @Autowired private UserService userService;
    @Autowired private OTPService otpService;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private EmailService emailService;

    // ✅ Register - Send OTP
    @PostMapping("/register/send-otp")
    public ResponseEntity<String> sendOtp(@RequestBody RegisterRequest request) {
        if (userService.emailExists(request.getEmail())) {
            return ResponseEntity.badRequest().body("Email already registered");
        }

        // Save username so it can be used later
        User user = new User(request.getUsername(), request.getEmail());
        String result = userService.send(user);
        return ResponseEntity.ok(result);
    }

    // ✅ Register - Verify OTP and Complete Registration
    @PostMapping("/register/verify-otp")
    public ResponseEntity<String> verifyOtpAndRegister(@RequestBody  RegisterRequest request,
                                                       @RequestParam String otp) {
        if (!otpService.verifyOTP(request.getEmail(), otp)) {
            return ResponseEntity.badRequest().body("Invalid or expired OTP");
        }

        if (userService.emailExists(request.getEmail())) {
            return ResponseEntity.badRequest().body("Email already registered");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        userService.registerUser(user);

        return ResponseEntity.ok("Registration successful!");
    }

    // ✅ Forgot Password - Send OTP
    @PostMapping("/forgot/send-otp")
    public ResponseEntity<String> sendForgotPasswordOtp(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body("Email is required");
        }

        if (!userService.emailExists(email)) {
            return ResponseEntity.badRequest().body("User not found with provided email");
        }

        otpService.sendOTP(email);
        return ResponseEntity.ok("OTP sent to your email");
    }

    // ✅ Forgot Password - Reset
    @PostMapping("/forgot/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody  ResetPasswordRequest request) {
        if (!otpService.verifyOTP(request.getEmail(), request.getOtp())) {
            return ResponseEntity.badRequest().body("Invalid or expired OTP");
        }

        userService.resetPassword(request.getEmail(), request.getNewPassword());
        return ResponseEntity.ok("Password updated successfully");
    }

    // ✅ Login
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> loginRequest) {
        String username = loginRequest.get("username");
        String password = loginRequest.get("password");

        if (username == null || password == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid request body");
        }

        User authenticatedUser = userService.authenticateUser(username, password);
        if (authenticatedUser != null) {
            return ResponseEntity.ok(authenticatedUser);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }

    // ✅ Get user by ID
    @GetMapping("user/{userId}")
    public ResponseEntity<?> getUserById(@PathVariable Long userId) {
        User user = userService.getUserById(userId);
        if (user != null) {
            return ResponseEntity.ok(user);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
        }
    }
}
