package com.company.riskplatform.risk;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import com.company.riskplatform.user.User;
import com.company.riskplatform.user.UserRepository;

@RestController
@RequestMapping("/api/risks")
public class RiskController {

    private final RiskService riskService;
    private final UserRepository userRepository;

    public RiskController(RiskService riskService, UserRepository userRepository) {
        this.riskService = riskService;
        this.userRepository = userRepository;
    }

    // ✅ MANAGER adds a new risk
    @PostMapping
    @PreAuthorize("hasRole('MANAGER')")
    public Risk addRisk(@RequestBody Risk risk,
                        @AuthenticationPrincipal UserDetails userDetails) {

        User manager = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return riskService.create(risk, manager);
    }

    // ✅ ALL ROLES can view all risks
    // NOTE: backend role VIEWER = UI label Leader
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','VIEWER')")
    public List<Risk> allRisks() {
        return riskService.listAll();
    }

    // ✅ MANAGER updates risk status/details
    // After review change: manager can work on all risks
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('MANAGER')")
    public Risk updateRisk(@PathVariable Long id,
                           @RequestBody Risk risk,
                           @AuthenticationPrincipal UserDetails userDetails) {

        User manager = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return riskService.update(id, risk, manager);
    }

    // ✅ LEADER adds/updates solution for a risk
    // NOTE: backend role VIEWER = UI label Leader
    @PutMapping("/{id}/leader-solution")
    @PreAuthorize("hasRole('VIEWER')")
    public Risk updateLeaderSolution(@PathVariable Long id,
                                     @RequestBody Risk risk,
                                     @AuthenticationPrincipal UserDetails userDetails) {

        User leader = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return riskService.updateLeaderSolution(id, risk.getLeaderSolution(), leader);
    }

    // ✅ MANAGER deletes risk
    // Admin no longer deletes risks
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('MANAGER')")
    public void deleteRisk(@PathVariable Long id,
                           @AuthenticationPrincipal UserDetails userDetails) {

        User manager = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        riskService.delete(id, manager);
    }

    // ✅ OPTIONAL SERVER-SIDE FILTER FOR ALL RISKS
    // If frontend already filters client-side, this can still remain available
    @PostMapping("/filter")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','VIEWER')")
    public List<Risk> filterRisks(@RequestBody RiskFilterDTO filter) {
        return riskService.filterAll(filter);
    }
}

