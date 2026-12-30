package com.medicare.config;

import com.medicare.model.*;
import com.medicare.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDate;
import java.time.LocalTime;

@Configuration
public class DataSeeder {
    @Bean
    CommandLineRunner seed(PatientRepository patients, DoctorRepository doctors,
                           AppointmentRepository appointments, InvoiceRepository invoices) {
        return args -> {
            if (patients.count() > 0) return;

            patients.save(new Patient("Aarav Sharma","aarav.sharma@example.test","+91 90000 11001",34,"Male","B+","Annual health check","Active"));
            patients.save(new Patient("Diya Reddy","diya.reddy@example.test","+91 90000 11002",28,"Female","O+","Migraine follow-up","Active"));
            patients.save(new Patient("Kabir Mehta","kabir.mehta@example.test","+91 90000 11003",52,"Male","A+","Cardiac consultation","Active"));
            patients.save(new Patient("Ananya Rao","ananya.rao@example.test","+91 90000 11004",41,"Female","AB+","Diabetes review","Active"));
            patients.save(new Patient("Ishaan Nair","ishaan.nair@example.test","+91 90000 11005",19,"Male","O-","Sports injury","Inactive"));
            patients.save(new Patient("Meera Iyer","meera.iyer@example.test","+91 90000 11006",63,"Female","A-","Orthopedic follow-up","Active"));

            doctors.save(new Doctor("Dr. Aditi Menon","Cardiology","aditi.menon@medicare-demo.example","+91 80 4000 1001","Available","violet"));
            doctors.save(new Doctor("Dr. Rohan Kulkarni","Neurology","rohan.kulkarni@medicare-demo.example","+91 80 4000 1002","Available","blue"));
            doctors.save(new Doctor("Dr. Priya Nair","Pediatrics","priya.nair@medicare-demo.example","+91 80 4000 1003","In surgery","rose"));
            doctors.save(new Doctor("Dr. Vikram Shah","Orthopedics","vikram.shah@medicare-demo.example","+91 80 4000 1004","Available","green"));
            doctors.save(new Doctor("Dr. Sneha Iyer","General Medicine","sneha.iyer@medicare-demo.example","+91 80 4000 1005","On leave","amber"));

            LocalDate today = LocalDate.now();
            appointments.save(new Appointment(1L,"Aarav Sharma",1L,"Dr. Aditi Menon","Cardiology",today,LocalTime.of(9,30),"Confirmed","Routine cardiac review"));
            appointments.save(new Appointment(2L,"Diya Reddy",2L,"Dr. Rohan Kulkarni","Neurology",today,LocalTime.of(10,15),"Checked in","Migraine follow-up"));
            appointments.save(new Appointment(3L,"Kabir Mehta",1L,"Dr. Aditi Menon","Cardiology",today,LocalTime.of(11,0),"In progress","Cardiac consultation"));
            appointments.save(new Appointment(4L,"Ananya Rao",5L,"Dr. Sneha Iyer","General Medicine",today.plusDays(1),LocalTime.of(14,0),"Confirmed","Diabetes review"));
            appointments.save(new Appointment(6L,"Meera Iyer",4L,"Dr. Vikram Shah","Orthopedics",today.plusDays(1),LocalTime.of(15,30),"Pending","Knee pain follow-up"));

            invoices.save(new Invoice("INV-2026-001",1L,"Aarav Sharma","Consultation",1200,"Paid",today.minusDays(2)));
            invoices.save(new Invoice("INV-2026-002",2L,"Diya Reddy","Neurology consultation",1800,"Paid",today.minusDays(1)));
            invoices.save(new Invoice("INV-2026-003",3L,"Kabir Mehta","Cardiac screening",4500,"Pending",today));
            invoices.save(new Invoice("INV-2026-004",4L,"Ananya Rao","Lab tests",950,"Paid",today));
        };
    }
}
