package com.company.riskplatform.user;

import com.company.riskplatform.exception.CustomExceptions.ValidationException;

import com.company.riskplatform.mail.EmailService;
import com.company.riskplatform.util.PasswordGenerator;

import jakarta.transaction.Transactional;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.company.riskplatform.admin.dto.UserResponseDTO;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder encoder;
    private final EmailService emailService;

    public UserService(UserRepository userRepository,
                       PasswordEncoder encoder,
                       EmailService emailService) {
        this.userRepository = userRepository;
        this.encoder = encoder;
        this.emailService = emailService;
    }

    @Transactional
    public void createUser(CreateUserDTO dto) {

        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new ValidationException("Email already exists");
        }

        String tempPassword = PasswordGenerator.generate();

        User user = new User();
        user.setEmail(dto.getEmail());
        user.setRole(dto.getRole());
        user.setPasswordHash(encoder.encode(tempPassword));
        user.setMustChangePassword(true);
        user.setIsActive(true);

        userRepository.save(user);

        emailService.sendCredentials(dto.getEmail(), tempPassword);
    }
    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User not found");
        }
        userRepository.deleteById(id);
    }
    

public List<UserResponseDTO> getAllUsers() {

    return userRepository.findAll()
            .stream()
            .map(user -> {
                UserResponseDTO dto = new UserResponseDTO();
                dto.setId(user.getId());
                dto.setEmail(user.getEmail());
                dto.setRole(user.getRole());
                return dto;
            })
            .toList();
}

}
