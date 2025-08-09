package com.example.issuetracker.controller;

import com.example.issuetracker.model.Issue;
import com.example.issuetracker.repository.IssueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/issues")
@CrossOrigin(origins = "*")
public class IssueController {

    @Autowired
    private IssueRepository repo;

    @PostMapping
    public Issue create(@RequestBody Issue issue) {
        issue.setCreatedAt(LocalDateTime.now());
        issue.setStatus("Open");
        return repo.save(issue);
    }

    @GetMapping
    public List<Issue> getAll() {
        return repo.findAll();
    }

    @PutMapping("/{id}")
    public Issue update(@PathVariable Long id, @RequestBody Issue updated) {
        Issue issue = repo.findById(id).orElseThrow();
        if (updated.getStatus() != null) {
            issue.setStatus(updated.getStatus());
        }
        return repo.save(issue);
    }
}
