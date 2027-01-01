package com.example.placementtracker.controller;
import com.example.placementtracker.entity.Job;
import com.example.placementtracker.repository.JobRepository;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/jobs") @CrossOrigin(origins="http://localhost:5173")
public class JobController {
 private final JobRepository repo;
 public JobController(JobRepository repo){this.repo=repo;}
 @GetMapping public List<Job> all(@RequestParam(required=false) String search){return (search==null||search.isBlank())?repo.findAll():repo.findByCompanyContainingIgnoreCaseOrRoleContainingIgnoreCase(search,search);}
 @GetMapping("/{id}") public ResponseEntity<Job> one(@PathVariable Long id){return repo.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());}
 @PostMapping public ResponseEntity<Job> create(@Valid @RequestBody Job job){job.setId(null);return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(job));}
 @PutMapping("/{id}") public ResponseEntity<Job> update(@PathVariable Long id,@Valid @RequestBody Job input){return repo.findById(id).map(j->{j.setCompany(input.getCompany());j.setRole(input.getRole());j.setLocation(input.getLocation());j.setJobType(input.getJobType());j.setPackageLpa(input.getPackageLpa());j.setDeadline(input.getDeadline());j.setDescription(input.getDescription());return ResponseEntity.ok(repo.save(j));}).orElse(ResponseEntity.notFound().build());}
 @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id){if(!repo.existsById(id))return ResponseEntity.notFound().build();repo.deleteById(id);return ResponseEntity.noContent().build();}
}
