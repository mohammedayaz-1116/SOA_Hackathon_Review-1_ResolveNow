package com.resolvenow.assignment.service;

import com.resolvenow.assignment.client.NotificationClient;
import com.resolvenow.assignment.dto.NotificationRequest;
import com.resolvenow.assignment.entity.Assignment;
import com.resolvenow.assignment.repo.AssignmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssignmentService {

    private final AssignmentRepository repository;
    private final NotificationClient notificationClient;

    public AssignmentService(
            AssignmentRepository repository,
            NotificationClient notificationClient) {

        this.repository = repository;
        this.notificationClient = notificationClient;
    }

    public Assignment createAssignment(
            Assignment assignment) {

        Assignment saved = repository.save(assignment);

        String message =
                "Complaint #" +
                saved.getComplaintId() +
                " has been assigned to " +
                saved.getDepartment() +
                " department.";

        NotificationRequest request =
                new NotificationRequest(
                        saved.getComplaintId(),
                        saved.getEmail(),
                        message
                );

        notificationClient.sendNotification(request);

        return saved;
    }

    public List<Assignment> getAll() {
        return repository.findAll();
    }
}