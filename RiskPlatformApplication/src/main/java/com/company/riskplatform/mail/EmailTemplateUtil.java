package com.company.riskplatform.mail;

public class EmailTemplateUtil {

    public static String buildCredentialsMessage(String email, String tempPassword) {
        return "Hello,\n\n"
                + "Your account has been created successfully.\n"
                + "Login Email: " + email + "\n"
                + "Temporary Password: " + tempPassword + "\n\n"
                + "Please login and change your password immediately.\n\n"
                + "Regards,\nRisk Platform Team";
    }
}

