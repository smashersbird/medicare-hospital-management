package com.medicare.controller;

import com.medicare.model.Patient;
import com.medicare.repository.PatientRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/patients")
public class PatientController {
    private final PatientRepository repository;
    public PatientController(PatientRepository repository) { this.repository = repository; }

    @GetMapping public List<Patient> all() { return repository.findAll(); }
    @GetMapping("/{id}") public Patient one(@PathVariable Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Patient not found")); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Patient create(@Valid @RequestBody Patient patient) { patient.setId(null); return repository.save(patient); }
    @PutMapping("/{id}") public Patient update(@PathVariable Long id, @Valid @RequestBody Patient patient) {
        Patient current = one(id);
        current.setName(patient.getName()); current.setEmail(patient.getEmail()); current.setPhone(patient.getPhone());
        current.setAge(patient.getAge()); current.setGender(patient.getGender()); current.setBloodGroup(patient.getBloodGroup());
        current.setCondition(patient.getCondition()); current.setStatus(patient.getStatus());
        return repository.save(current);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { repository.delete(one(id)); }
}
