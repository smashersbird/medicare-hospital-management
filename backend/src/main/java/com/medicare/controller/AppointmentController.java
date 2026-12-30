package com.medicare.controller;

import com.medicare.model.Appointment;
import com.medicare.repository.AppointmentRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    private final AppointmentRepository repository;
    public AppointmentController(AppointmentRepository repository) { this.repository = repository; }

    @GetMapping public List<Appointment> all() { return repository.findAll(); }
    @GetMapping("/{id}") public Appointment one(@PathVariable Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Appointment not found")); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Appointment create(@Valid @RequestBody Appointment appointment) { appointment.setId(null); return repository.save(appointment); }
    @PutMapping("/{id}") public Appointment update(@PathVariable Long id, @Valid @RequestBody Appointment appointment) {
        Appointment current = one(id);
        current.setPatientId(appointment.getPatientId()); current.setPatientName(appointment.getPatientName());
        current.setDoctorId(appointment.getDoctorId()); current.setDoctorName(appointment.getDoctorName());
        current.setDepartment(appointment.getDepartment()); current.setAppointmentDate(appointment.getAppointmentDate());
        current.setAppointmentTime(appointment.getAppointmentTime()); current.setStatus(appointment.getStatus());
        current.setReason(appointment.getReason());
        return repository.save(current);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { repository.delete(one(id)); }
}
