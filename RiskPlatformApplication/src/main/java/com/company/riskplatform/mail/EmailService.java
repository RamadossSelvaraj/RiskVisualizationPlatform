package com.company.riskplatform.mail;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender sender;

    public EmailService(JavaMailSender sender) {
        this.sender = sender;
    }

    public void sendCredentials(String toEmail, String tempPassword) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("santhoshraman7155@gmail.com"); 
        message.setTo(toEmail);
        message.setSubject("Your Risk Platform Login Credentials");
        message.setText(
            EmailTemplateUtil.buildCredentialsMessage(toEmail, tempPassword)
        );
        sender.send(message);
    }
}

