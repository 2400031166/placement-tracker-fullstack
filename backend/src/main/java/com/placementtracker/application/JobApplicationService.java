package com.placementtracker.application;

import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class JobApplicationService {
    private final JobApplicationRepository repository;

    public JobApplicationService(JobApplicationRepository repository) {
        this.repository = repository;
    }

    public List<JobApplication> findAll() {
        return repository.findAllByOrderByApplicationDateDesc();
    }

    public JobApplication create(CreateApplicationRequest request) {
        JobApplication application = new JobApplication(
                request.companyName().trim(),
                request.jobTitle().trim(),
                request.applicationDate() == null ? LocalDate.now() : request.applicationDate(),
                request.status() == null ? ApplicationStatus.APPLIED : request.status(),
                request.notes());
        return repository.save(application);
    }

    public JobApplication updateStatus(Long id, ApplicationStatus status) {
        JobApplication application = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        application.setStatus(status);
        return repository.save(application);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        repository.deleteById(id);
    }
}
