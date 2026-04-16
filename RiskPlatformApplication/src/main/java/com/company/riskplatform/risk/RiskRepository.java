package com.company.riskplatform.risk;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.company.riskplatform.user.User;

public interface RiskRepository extends JpaRepository<Risk, Long> {

    // ✅ REQUIRED for user deletion logic
    List<Risk> findByCreatedBy(User user);
}
