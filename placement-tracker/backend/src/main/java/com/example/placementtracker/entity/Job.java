package com.example.placementtracker.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
@Entity @Table(name="jobs")
public class Job {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String company;
 @NotBlank private String role;
 private String location;
 @NotBlank private String jobType;
 @PositiveOrZero private Double packageLpa;
 private LocalDate deadline;
 @Column(length=1500) private String description;
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getCompany(){return company;} public void setCompany(String company){this.company=company;}
 public String getRole(){return role;} public void setRole(String role){this.role=role;}
 public String getLocation(){return location;} public void setLocation(String location){this.location=location;}
 public String getJobType(){return jobType;} public void setJobType(String jobType){this.jobType=jobType;}
 public Double getPackageLpa(){return packageLpa;} public void setPackageLpa(Double packageLpa){this.packageLpa=packageLpa;}
 public LocalDate getDeadline(){return deadline;} public void setDeadline(LocalDate deadline){this.deadline=deadline;}
 public String getDescription(){return description;} public void setDescription(String description){this.description=description;}
}
