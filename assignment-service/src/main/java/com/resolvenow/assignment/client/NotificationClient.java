package com.resolvenow.assignment.client;

import com.resolvenow.assignment.dto.NotificationRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "notification-service")
public interface NotificationClient {

    @PostMapping("/api/notifications")
    Object sendNotification(
            @RequestBody NotificationRequest request
    );
}