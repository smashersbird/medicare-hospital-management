package com.medicare.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "patients")
public class Patient {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank private String name;
    @Email @NotBlank private String email;
    @NotBlank private String phone;
    @Min(0) private int age;
    private String gender;
    private String bloodGroup;
    private String condition;
    private String status = "Active";

    public Patient() {}
    public Patient(String name, String email, String phone, int age, String gender, String bloodGroup, String condition, String status) {
        this.name=name; this.email=email; this.phone=phone; this.age=age; this.gender=gender;
        this.bloodGroup=bloodGroup; this.condition=condition; this.status=status;
    }
    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getName(){return name;} public void setName(String name){this.name=name;}
    public String getEmail(){return email;} public void setEmail(String email){this.email=email;}
    public String getPhone(){return phone;} public void setPhone(String phone){this.phone=phone;}
    public int getAge(){return age;} public void setAge(int age){this.age=age;}
    public String getGender(){return gender;} public void setGender(String gender){this.gender=gender;}
    public String getBloodGroup(){return bloodGroup;} public void setBloodGroup(String bloodGroup){this.bloodGroup=bloodGroup;}
    public String getCondition(){return condition;} public void setCondition(String condition){this.condition=condition;}
    public String getStatus(){return status;} public void setStatus(String status){this.status=status;}
}
