package com.medicare.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "appointments")
public class Appointment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long patientId;
    private String patientName;
    private Long doctorId;
    private String doctorName;
    private String department;
    private LocalDate appointmentDate;
    private LocalTime appointmentTime;
    @NotBlank private String status;
    private String reason;

    public Appointment() {}
    public Appointment(Long patientId, String patientName, Long doctorId, String doctorName, String department,
                       LocalDate appointmentDate, LocalTime appointmentTime, String status, String reason) {
        this.patientId=patientId; this.patientName=patientName; this.doctorId=doctorId; this.doctorName=doctorName;
        this.department=department; this.appointmentDate=appointmentDate; this.appointmentTime=appointmentTime;
        this.status=status; this.reason=reason;
    }
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public Long getPatientId(){return patientId;} public void setPatientId(Long patientId){this.patientId=patientId;}
    public String getPatientName(){return patientName;} public void setPatientName(String patientName){this.patientName=patientName;}
    public Long getDoctorId(){return doctorId;} public void setDoctorId(Long doctorId){this.doctorId=doctorId;}
    public String getDoctorName(){return doctorName;} public void setDoctorName(String doctorName){this.doctorName=doctorName;}
    public String getDepartment(){return department;} public void setDepartment(String department){this.department=department;}
    public LocalDate getAppointmentDate(){return appointmentDate;} public void setAppointmentDate(LocalDate appointmentDate){this.appointmentDate=appointmentDate;}
    public LocalTime getAppointmentTime(){return appointmentTime;} public void setAppointmentTime(LocalTime appointmentTime){this.appointmentTime=appointmentTime;}
    public String getStatus(){return status;} public void setStatus(String status){this.status=status;}
    public String getReason(){return reason;} public void setReason(String reason){this.reason=reason;}
}
