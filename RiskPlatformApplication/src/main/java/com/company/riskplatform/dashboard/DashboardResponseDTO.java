package com.company.riskplatform.dashboard;

import com.company.riskplatform.risk.Risk;

import java.util.List;
import java.util.Map;

public class DashboardResponseDTO {

    private long totalRisks;
    private long openRisks;
    private long inProgressRisks;
    private long closedRisks;

    private Map<String, Long> categoryDistribution;
    private Map<String, Long> statusDistribution;
    private Map<String, Long> agingDistribution;

    private List<Risk> recentRisks;

    public long getTotalRisks() {
        return totalRisks;
    }

    public void setTotalRisks(long totalRisks) {
        this.totalRisks = totalRisks;
    }

    public long getOpenRisks() {
        return openRisks;
    }

    public void setOpenRisks(long openRisks) {
        this.openRisks = openRisks;
    }

    public long getInProgressRisks() {
        return inProgressRisks;
    }

    public void setInProgressRisks(long inProgressRisks) {
        this.inProgressRisks = inProgressRisks;
    }

    public long getClosedRisks() {
        return closedRisks;
    }

    public void setClosedRisks(long closedRisks) {
        this.closedRisks = closedRisks;
    }

    public Map<String, Long> getCategoryDistribution() {
        return categoryDistribution;
    }

    public void setCategoryDistribution(Map<String, Long> categoryDistribution) {
        this.categoryDistribution = categoryDistribution;
    }

    public Map<String, Long> getStatusDistribution() {
        return statusDistribution;
    }

    public void setStatusDistribution(Map<String, Long> statusDistribution) {
        this.statusDistribution = statusDistribution;
    }

    public Map<String, Long> getAgingDistribution() {
        return agingDistribution;
    }

    public void setAgingDistribution(Map<String, Long> agingDistribution) {
        this.agingDistribution = agingDistribution;
    }

    public List<Risk> getRecentRisks() {
        return recentRisks;
    }

    public void setRecentRisks(List<Risk> recentRisks) {
        this.recentRisks = recentRisks;
    }
}

