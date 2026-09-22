package com.resolvenow.assignment.controller;

import com.resolvenow.assignment.entity.Assignment;
import com.resolvenow.assignment.service.AssignmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin
public class AssignmentController {

    private final AssignmentService service;

    public AssignmentController(AssignmentService service) {
        this.service = service;
    }

    @PostMapping
    public Assignment create(
            @RequestBody Assignment assignment) {

        return service.createAssignment(assignment);
    }

    @GetMapping
    public List<Assignment> getAll() {
        return service.getAll();
    }
}