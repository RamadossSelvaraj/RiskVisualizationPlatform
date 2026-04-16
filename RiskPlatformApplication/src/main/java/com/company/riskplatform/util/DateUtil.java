package com.company.riskplatform.util;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

public class DateUtil {

    public static String getAgingBucket(LocalDate createdDate) {
        if (createdDate == null) {
            return "UNKNOWN";
        }

        long days = ChronoUnit.DAYS.between(createdDate, LocalDate.now());

        if (days <= 3) {
            return "0-3 DAYS";
        } else if (days <= 7) {
            return "4-7 DAYS";
        } else {
            return "7+ DAYS";
        }
    }
}

