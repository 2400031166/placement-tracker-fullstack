package com.example.placementtracker.repository;
import com.example.placementtracker.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface ApplicationRepository extends JpaRepository<Application,Long> {
 List<Application> findByStudentEmailIgnoreCase(String email);
 boolean existsByStudentEmailIgnoreCaseAndJobId(String email,Long jobId);
 long countByStatusIgnoreCase(String status);
}
