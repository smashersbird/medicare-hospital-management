package com.medicare.controller;

import com.medicare.model.*;
import com.medicare.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final PatientRepository patients;
    private final DoctorRepository doctors;
    private final AppointmentRepository appointments;
    private final InvoiceRepository invoices;

    public DashboardController(PatientRepository patients, DoctorRepository doctors,
                               AppointmentRepository appointments, InvoiceRepository invoices) {
        this.patients=patients; this.doctors=doctors; this.appointments=appointments; this.invoices=invoices;
    }

    @GetMapping
    public Map<String,Object> summary() {
        List<Invoice> allInvoices = invoices.findAll();
        double revenue = allInvoices.stream().filter(i -> "Paid".equalsIgnoreCase(i.getStatus())).mapToDouble(Invoice::getAmount).sum();
        long pending = allInvoices.stream().filter(i -> "Pending".equalsIgnoreCase(i.getStatus())).count();
        List<Appointment> recent = appointments.findAll().stream()
                .sorted(Comparator.comparing(Appointment::getAppointmentDate, Comparator.nullsLast(Comparator.reverseOrder())))
                .limit(6).toList();
        return Map.of(
            "totalPatients", patients.count(),
            "totalDoctors", doctors.count(),
            "totalAppointments", appointments.count(),
            "paidRevenue", revenue,
            "pendingInvoices", pending,
            "recentAppointments", recent
        );
    }
}
