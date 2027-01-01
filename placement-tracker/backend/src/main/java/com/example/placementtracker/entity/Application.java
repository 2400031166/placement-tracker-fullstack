package com.example.placementtracker.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;
@Entity @Table(name="applications", uniqueConstraints=@UniqueConstraint(columnNames={"studentEmail","job_id"}))
public class Application {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank private String studentName;
 @NotBlank @Column(nullable=false) private String studentEmail;
 @ManyToOne(optional=false) @JoinColumn(name="job_id") private Job job;
 @NotBlank private String status="Applied";
 private LocalDate appliedOn=LocalDate.now();
 public Long getId(){return id;} public void setId(Long id){this.id=id;}
 public String getStudentName(){return studentName;} public void setStudentName(String v){studentName=v;}
 public String getStudentEmail(){return studentEmail;} public void setStudentEmail(String v){studentEmail=v;}
 public Job getJob(){return job;} public void setJob(Job v){job=v;}
 public String getStatus(){return status;} public void setStatus(String v){status=v;}
 public LocalDate getAppliedOn(){return appliedOn;} public void setAppliedOn(LocalDate v){appliedOn=v;}
}
