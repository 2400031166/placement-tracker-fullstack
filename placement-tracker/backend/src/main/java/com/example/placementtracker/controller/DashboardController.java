package com.example.placementtracker.controller;
import com.example.placementtracker.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/dashboard") @CrossOrigin(origins="http://localhost:5173")
public class DashboardController {
 private final JobRepository jobs; private final ApplicationRepository apps;
 public DashboardController(JobRepository j,ApplicationRepository a){jobs=j;apps=a;}
 @GetMapping public Map<String,Long> stats(){return Map.of("jobs",jobs.count(),"applications",apps.count(),"shortlisted",apps.countByStatusIgnoreCase("Shortlisted"),"selected",apps.countByStatusIgnoreCase("Selected"));}
}
