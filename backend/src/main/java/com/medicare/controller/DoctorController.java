package com.medicare.controller;

import com.medicare.model.Doctor;
import com.medicare.repository.DoctorRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {
    private final DoctorRepository repository;
    public DoctorController(DoctorRepository repository) { this.repository = repository; }

    @GetMapping public List<Doctor> all() { return repository.findAll(); }
    @GetMapping("/{id}") public Doctor one(@PathVariable Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Doctor not found")); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Doctor create(@Valid @RequestBody Doctor doctor) { doctor.setId(null); return repository.save(doctor); }
    @PutMapping("/{id}") public Doctor update(@PathVariable Long id, @Valid @RequestBody Doctor doctor) {
        Doctor current = one(id);
        current.setName(doctor.getName()); current.setSpecialty(doctor.getSpecialty()); current.setEmail(doctor.getEmail());
        current.setPhone(doctor.getPhone()); current.setAvailability(doctor.getAvailability()); current.setAvatarColor(doctor.getAvatarColor());
        return repository.save(current);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { repository.delete(one(id)); }
}
