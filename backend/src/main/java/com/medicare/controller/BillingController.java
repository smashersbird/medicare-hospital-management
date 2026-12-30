package com.medicare.controller;

import com.medicare.model.Invoice;
import com.medicare.repository.InvoiceRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/billing")
public class BillingController {
    private final InvoiceRepository repository;
    public BillingController(InvoiceRepository repository) { this.repository = repository; }

    @GetMapping public List<Invoice> all() { return repository.findAll(); }
    @GetMapping("/{id}") public Invoice one(@PathVariable Long id) { return repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Invoice not found")); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Invoice create(@RequestBody Invoice invoice) { invoice.setId(null); return repository.save(invoice); }
    @PutMapping("/{id}") public Invoice update(@PathVariable Long id, @RequestBody Invoice invoice) {
        Invoice current = one(id);
        current.setInvoiceNumber(invoice.getInvoiceNumber()); current.setPatientId(invoice.getPatientId());
        current.setPatientName(invoice.getPatientName()); current.setService(invoice.getService());
        current.setAmount(invoice.getAmount()); current.setStatus(invoice.getStatus()); current.setInvoiceDate(invoice.getInvoiceDate());
        return repository.save(current);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id) { repository.delete(one(id)); }
}
