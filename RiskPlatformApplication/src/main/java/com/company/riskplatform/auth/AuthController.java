package com.company.riskplatform.auth;

import com.company.riskplatform.auth.dto.ChangePasswordDTO;
import com.company.riskplatform.security.JwtUtil;
import com.company.riskplatform.user.User;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtUtil jwtUtil;

    public AuthController(AuthService authService,
                          JwtUtil jwtUtil) {
        this.authService = authService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public LoginResponseDTO login(@RequestBody LoginRequestDTO request) {

        User user = authService.authenticate(request);

        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        LoginResponseDTO response = new LoginResponseDTO();
        response.setToken(token);
        response.setRole(user.getRole().name());
        response.setMustChangePassword(user.getMustChangePassword());

        return response;
    }

    @PostMapping("/change-password")
    public void changePassword(@RequestBody ChangePasswordDTO dto) {
        authService.changePassword(dto.getEmail(), dto);
    }

    @ExceptionHandler({
            BadCredentialsException.class,
            UsernameNotFoundException.class
    })
    @ResponseStatus(HttpStatus.UNAUTHORIZED)
    public String handleAuthException(Exception ex) {
        return ex.getMessage();
    }
}

