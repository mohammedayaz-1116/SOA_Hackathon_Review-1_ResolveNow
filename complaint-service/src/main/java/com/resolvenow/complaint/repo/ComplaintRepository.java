package com.resolvenow.complaint.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.resolvenow.complaint.entity.Complaint;

public interface ComplaintRepository 
extends JpaRepository<Complaint, Long>{

}
