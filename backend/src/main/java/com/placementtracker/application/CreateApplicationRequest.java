package com.placementtracker.application;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record CreateApplicationRequest(
        @NotBlank @Size(max = 120) String companyName,
        @NotBlank @Size(max = 120) String jobTitle,
        LocalDate applicationDate,
        ApplicationStatus status,
        @Size(max = 2000) String notes) {
}
