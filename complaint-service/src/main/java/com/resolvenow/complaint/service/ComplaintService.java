package com.resolvenow.complaint.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.resolvenow.complaint.client.AssignmentClient;
import com.resolvenow.complaint.dto.AssignmentRequest;
import com.resolvenow.complaint.entity.Complaint;
import com.resolvenow.complaint.repo.ComplaintRepository;

@Service
public class ComplaintService {
	
	private final ComplaintRepository repository;
    private final AssignmentClient assignmentClient;

    public ComplaintService(
            ComplaintRepository repository,
            AssignmentClient assignmentClient) {

        this.repository = repository;
        this.assignmentClient = assignmentClient;
    }

    public Complaint createComplaint(Complaint complaint) {

        Complaint saved = repository.save(complaint);

        AssignmentRequest request =
                new AssignmentRequest(
                        saved.getId(),
                        saved.getDepartment(),
                        saved.getEmail()
                );

        assignmentClient.createAssignment(request);

        return saved;
    }

    public List<Complaint> getAllComplaints() {
        return repository.findAll();
    }

    public Complaint getComplaint(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));
    }

    public void deleteComplaint(Long id) {
        repository.deleteById(id);
    }

}
