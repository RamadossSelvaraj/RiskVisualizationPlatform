package com.company.riskplatform.risk;

import com.company.riskplatform.user.User;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class RiskService {

    private final RiskRepository riskRepository;

    public RiskService(RiskRepository riskRepository) {
        this.riskRepository = riskRepository;
    }

    // ✅ MANAGER creates a new risk
    public Risk create(Risk risk, User manager) {
        risk.setCreatedBy(manager);
        risk.setCreatedDate(LocalDate.now());
        risk.setUpdatedAt(LocalDateTime.now());
        risk.setStatus(Status.OPEN);
        return riskRepository.save(risk);
    }

    // ✅ ALL RISKS (used by Admin / Manager / Leader)
    public List<Risk> listAll() {
        return riskRepository.findAll();
    }

    // ✅ MANAGER can update all risks now
    public Risk update(Long id, Risk updatedRisk, User manager) {
        Risk existing = riskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Risk not found"));

        // Keep existing creator
        existing.setTitle(updatedRisk.getTitle());
        existing.setDescription(updatedRisk.getDescription());
        existing.setCategory(updatedRisk.getCategory());
        existing.setSeverity(updatedRisk.getSeverity());

        // ✅ Business rule: CLOSED risk cannot be reopened
        if (existing.getStatus() == Status.CLOSED &&
                updatedRisk.getStatus() != Status.CLOSED) {
            throw new RuntimeException("Closed risk cannot be reopened");
        }

        existing.setStatus(updatedRisk.getStatus());
        existing.setUpdatedAt(LocalDateTime.now());

        return riskRepository.save(existing);
    }

    // ✅ LEADER adds/updates solution
    public Risk updateLeaderSolution(Long id, String leaderSolution, User leader) {
        Risk existing = riskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Risk not found"));

        existing.setLeaderSolution(leaderSolution);
        existing.setUpdatedAt(LocalDateTime.now());

        return riskRepository.save(existing);
    }

    // ✅ MANAGER deletes risk
    public void delete(Long id, User manager) {
        Risk existing = riskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Risk not found"));

        riskRepository.delete(existing);
    }

    // ✅ FILTER ALL RISKS
    public List<Risk> filterAll(RiskFilterDTO filter) {
        return riskRepository.findAll().stream()
                .filter(r -> filter.getCategory() == null || r.getCategory() == filter.getCategory())
                .filter(r -> filter.getStatus() == null || r.getStatus() == filter.getStatus())
                .filter(r -> filter.getDate() == null || r.getCreatedDate().equals(filter.getDate()))
                .filter(r -> filter.getKeyword() == null || filter.getKeyword().isBlank()
                        || r.getTitle().toLowerCase().contains(filter.getKeyword().toLowerCase())
                        || (r.getDescription() != null
                        && r.getDescription().toLowerCase().contains(filter.getKeyword().toLowerCase()))
                        || (r.getLeaderSolution() != null
                        && r.getLeaderSolution().toLowerCase().contains(filter.getKeyword().toLowerCase())))
                .toList();
    }
}
