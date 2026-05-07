package com.fintrack.dashboard;

import com.fintrack.security.CurrentUser;
import com.fintrack.transaction.Transaction;
import com.fintrack.transaction.TransactionRepository;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class DashboardController {
    private final TransactionRepository repo;
    private final CurrentUser current;
    public DashboardController(TransactionRepository repo, CurrentUser current){ this.repo=repo; this.current=current; }

    @GetMapping("/dashboard/stats")
    public Map<String, Object> stats(@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate from,
                                     @RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate to) {
        var tx = repo.findByUserIdAndDateBetweenOrderByDateDesc(current.id(), from, to);
        double income = tx.stream().filter(t -> "income".equals(t.getType())).mapToDouble(Transaction::getAmount).sum();
        double expenses = tx.stream().filter(t -> "expense".equals(t.getType())).mapToDouble(Transaction::getAmount).sum();
        return Map.of("income", income, "expenses", expenses, "balance", income - expenses, "count", tx.size());
    }

    @GetMapping("/reports/by-category")
    public Map<String, Double> byCategory(@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate from,
                                          @RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate to) {
        return repo.findByUserIdAndDateBetweenOrderByDateDesc(current.id(), from, to).stream()
            .filter(t -> "expense".equals(t.getType()))
            .collect(Collectors.groupingBy(Transaction::getCategory, Collectors.summingDouble(Transaction::getAmount)));
    }
}