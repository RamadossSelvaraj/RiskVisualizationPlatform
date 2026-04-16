package com.company.riskplatform.auth;

import com.company.riskplatform.auth.dto.ChangePasswordDTO;
import com.company.riskplatform.user.User;
import com.company.riskplatform.user.UserRepository;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User authenticate(LoginRequestDTO request) {

        User user = userRepository.findByEmail(request.getEmail().trim())
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPasswordHash())) {
            throw new BadCredentialsException("Invalid password");
        }

        if (!user.getIsActive()) {
            throw new BadCredentialsException("User is inactive");
        }

        return user;
    }

    public void changePassword(String email, ChangePasswordDTO dto) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        if (!passwordEncoder.matches(
                dto.getOldPassword(),
                user.getPasswordHash())) {
            throw new BadCredentialsException("Old password is incorrect");
        }

        user.setPasswordHash(
                passwordEncoder.encode(dto.getNewPassword())
        );
        user.setMustChangePassword(false);

        userRepository.save(user);
    }
}
