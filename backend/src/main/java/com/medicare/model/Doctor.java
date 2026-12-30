package com.medicare.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "doctors")
public class Doctor {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank private String name;
    @NotBlank private String specialty;
    @Email @NotBlank private String email;
    private String phone;
    private String availability = "Available";
    private String avatarColor = "blue";

    public Doctor() {}
    public Doctor(String name, String specialty, String email, String phone, String availability, String avatarColor) {
        this.name=name; this.specialty=specialty; this.email=email; this.phone=phone;
        this.availability=availability; this.avatarColor=avatarColor;
    }
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getName(){return name;} public void setName(String name){this.name=name;}
    public String getSpecialty(){return specialty;} public void setSpecialty(String specialty){this.specialty=specialty;}
    public String getEmail(){return email;} public void setEmail(String email){this.email=email;}
    public String getPhone(){return phone;} public void setPhone(String phone){this.phone=phone;}
    public String getAvailability(){return availability;} public void setAvailability(String availability){this.availability=availability;}
    public String getAvatarColor(){return avatarColor;} public void setAvatarColor(String avatarColor){this.avatarColor=avatarColor;}
}
