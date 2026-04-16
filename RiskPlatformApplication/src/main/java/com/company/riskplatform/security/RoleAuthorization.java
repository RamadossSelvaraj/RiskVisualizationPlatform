package com.company.riskplatform.security;

import com.company.riskplatform.user.Role;
import com.company.riskplatform.user.User;

public class RoleAuthorization {

    public static boolean isAdmin(User user) {
        return user != null && user.getRole() == Role.ADMIN;
    }

    public static boolean isManager(User user) {
        return user != null && user.getRole() == Role.MANAGER;
    }

    public static boolean isViewer(User user) {
        return user != null && user.getRole() == Role.VIEWER;
    }
}

