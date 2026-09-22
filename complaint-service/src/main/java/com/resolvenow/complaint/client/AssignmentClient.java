package com.resolvenow.complaint.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.resolvenow.complaint.dto.AssignmentRequest;

@FeignClient(name = "assignment-service")
public interface AssignmentClient {
	
	@PostMapping("/api/assignments")
    Object createAssignment(
            @RequestBody AssignmentRequest request
    );

}
