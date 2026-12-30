package com.medicare.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "invoices")
public class Invoice {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String invoiceNumber;
    private Long patientId;
    private String patientName;
    private String service;
    private double amount;
    private String status;
    private LocalDate invoiceDate;

    public Invoice() {}
    public Invoice(String invoiceNumber, Long patientId, String patientName, String service, double amount, String status, LocalDate invoiceDate) {
        this.invoiceNumber=invoiceNumber; this.patientId=patientId; this.patientName=patientName;
        this.service=service; this.amount=amount; this.status=status; this.invoiceDate=invoiceDate;
    }
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getInvoiceNumber(){return invoiceNumber;} public void setInvoiceNumber(String invoiceNumber){this.invoiceNumber=invoiceNumber;}
    public Long getPatientId(){return patientId;} public void setPatientId(Long patientId){this.patientId=patientId;}
    public String getPatientName(){return patientName;} public void setPatientName(String patientName){this.patientName=patientName;}
    public String getService(){return service;} public void setService(String service){this.service=service;}
    public double getAmount(){return amount;} public void setAmount(double amount){this.amount=amount;}
    public String getStatus(){return status;} public void setStatus(String status){this.status=status;}
    public LocalDate getInvoiceDate(){return invoiceDate;} public void setInvoiceDate(LocalDate invoiceDate){this.invoiceDate=invoiceDate;}
}
