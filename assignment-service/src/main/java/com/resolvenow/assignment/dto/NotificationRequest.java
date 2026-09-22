package com.resolvenow.assignment.dto;

public class NotificationRequest {

    private Long complaintId;
    private String email;
    private String message;

    public NotificationRequest() {
    }

    public NotificationRequest(
            Long complaintId,
            String email,
            String message) {

        this.complaintId = complaintId;
        this.email = email;
        this.message = message;
    }

    public Long getComplaintId() {
        return complaintId;
    }

    public String getEmail() {
        return email;
    }

    public String getMessage() {
        return message;
    }
}