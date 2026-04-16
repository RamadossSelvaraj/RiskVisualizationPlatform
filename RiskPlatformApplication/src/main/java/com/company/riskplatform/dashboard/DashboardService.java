package com.company.riskplatform.dashboard;

import com.company.riskplatform.risk.Risk;
import com.company.riskplatform.risk.RiskRepository;
import com.company.riskplatform.risk.Status;
import com.company.riskplatform.util.DateUtil;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final RiskRepository riskRepository;

    public DashboardService(RiskRepository riskRepository) {
        this.riskRepository = riskRepository;
    }

    public DashboardResponseDTO getDashboardSummary() {

        List<Risk> risks = riskRepository.findAll();
        DashboardResponseDTO dto = new DashboardResponseDTO();

        dto.setTotalRisks(risks.size());

        dto.setOpenRisks(
                risks.stream()
                        .filter(r -> r.getStatus() == Status.OPEN)
                        .count()
        );

        dto.setInProgressRisks(
                risks.stream()
                        .filter(r -> r.getStatus() == Status.IN_PROGRESS)
                        .count()
        );

        dto.setClosedRisks(
                risks.stream()
                        .filter(r -> r.getStatus() == Status.CLOSED)
                        .count()
        );

        Map<String, Long> categoryMap = risks.stream()
                .filter(r -> r.getCategory() != null)
                .collect(Collectors.groupingBy(
                        r -> r.getCategory().name(),
                        Collectors.counting()
                ));
        dto.setCategoryDistribution(categoryMap);

        Map<String, Long> statusMap = risks.stream()
                .collect(Collectors.groupingBy(
                        r -> r.getStatus() != null ? r.getStatus().name() : "UNKNOWN",
                        Collectors.counting()
                ));
        dto.setStatusDistribution(statusMap);

        Map<String, Long> agingMap = risks.stream()
                .filter(r -> r.getCreatedDate() != null)
                .collect(Collectors.groupingBy(
                        r -> DateUtil.getAgingBucket(r.getCreatedDate()),
                        Collectors.counting()
                ));
        dto.setAgingDistribution(agingMap);

        List<Risk> recentRisks = risks.stream()
                .filter(r -> r.getCreatedDate() != null)
                .sorted(Comparator.comparing(Risk::getCreatedDate).reversed())
                .limit(5)
                .collect(Collectors.toList());
        dto.setRecentRisks(recentRisks);

        return dto;
    }
}

