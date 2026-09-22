package com.resolvenow.notification.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.resolvenow.notification.entity.Notification;

public interface NotificationRepository 
       extends JpaRepository<Notification, Long> {

}
