package com.medicare.controller;

import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/hospital")
public class HospitalController {
    @GetMapping
    public Map<String, Object> profile() {
        return Map.of(
            "name", "MediCare City Hospital",
            "tagline", "Compassionate care. Better outcomes.",
            "address", "18 Residency Road, Bengaluru, Karnataka 560025",
            "phone", "+91 80 4567 8900",
            "email", "hello@medicare-demo.example",
            "departments", 12,
            "beds", 240,
            "emergency", "24/7"
        );
    }
}
