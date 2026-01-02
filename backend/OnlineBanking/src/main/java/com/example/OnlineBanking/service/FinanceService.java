package com.example.OnlineBanking.service;

import com.example.OnlineBanking.model.Expense;
import com.example.OnlineBanking.model.Goal;
import com.example.OnlineBanking.repository.ExpenseRepo;
import com.example.OnlineBanking.repository.GoalRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FinanceService {

    @Autowired
    private ExpenseRepo expenseRepo;

    @Autowired
    private GoalRepo goalRepo;

    public Expense saveExpense(Expense e) {
        return expenseRepo.save(e);
    }

    public List<Expense> getAllExpenses() {
        return expenseRepo.findAll();
    }

    public Goal saveGoal(Goal g) {
        return goalRepo.save(g);
    }

    public List<Goal> getAllGoals() {
        return goalRepo.findAll();
    }
}


