package com.resolvenow.complaint.dto;

public class AssignmentRequest {
	
	private Long complaintId;
    private String department;
    private String email;

    public AssignmentRequest() {
    }

    public AssignmentRequest(Long complaintId,
                             String department,
                             String email) {
        this.complaintId = complaintId;
        this.department = department;
        this.email = email;
    }

    public Long getComplaintId() {
        return complaintId;
    }

    public String getDepartment() {
        return department;
    }

    public String getEmail() {
        return email;
    }

}
