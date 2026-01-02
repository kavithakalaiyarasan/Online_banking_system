package com.example.OnlineBanking.controller;

import com.example.OnlineBanking.model.Expense;
import com.example.OnlineBanking.model.Goal;
import com.example.OnlineBanking.service.FinanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/api/finance")

public class FinanceController {

    @Autowired
    private FinanceService financeService;

    @PostMapping("/expense")
    public Expense addExpense(@RequestBody Expense expense) {
        return financeService.saveExpense(expense);
    }

    @GetMapping("/expenses")
    public List<Expense> getExpenses() {
        return financeService.getAllExpenses();
    }

    @PostMapping("/goal")
    public Goal addGoal(@RequestBody Goal goal) {
        return financeService.saveGoal(goal);
    }

    @GetMapping("/goals")
    public List<Goal> getGoals() {
        return financeService.getAllGoals();
    }
}
