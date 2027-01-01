package com.example.placementtracker.controller;
import com.example.placementtracker.entity.*;
import com.example.placementtracker.repository.*;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/applications") @CrossOrigin(origins="http://localhost:5173")
public class ApplicationController {
 private final ApplicationRepository applications; private final JobRepository jobs;
 public ApplicationController(ApplicationRepository a,JobRepository j){applications=a;jobs=j;}
 @GetMapping public List<Application> all(@RequestParam(required=false) String email){return email==null?applications.findAll():applications.findByStudentEmailIgnoreCase(email);}
 @PostMapping public ResponseEntity<?> apply(@Valid @RequestBody ApplyRequest req){
  Job job=jobs.findById(req.jobId()).orElse(null); if(job==null)return ResponseEntity.badRequest().body(Map.of("message","Job not found"));
  if(applications.existsByStudentEmailIgnoreCaseAndJobId(req.studentEmail(),req.jobId()))return ResponseEntity.status(409).body(Map.of("message","You have already applied for this job"));
  Application a=new Application();a.setStudentName(req.studentName());a.setStudentEmail(req.studentEmail());a.setJob(job);a.setStatus("Applied");return ResponseEntity.status(201).body(applications.save(a));
 }
 @PatchMapping("/{id}/status") public ResponseEntity<?> status(@PathVariable Long id,@RequestBody Map<String,String> body){return applications.findById(id).map(a->{String s=body.get("status");if(!Set.of("Applied","Shortlisted","Interview","Selected","Rejected").contains(s))return ResponseEntity.badRequest().body(Map.of("message","Invalid status"));a.setStatus(s);return ResponseEntity.ok(applications.save(a));}).orElse(ResponseEntity.notFound().build());}
 public record ApplyRequest(String studentName,String studentEmail,Long jobId) {}
}
