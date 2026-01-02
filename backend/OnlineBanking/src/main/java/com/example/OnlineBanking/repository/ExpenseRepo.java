package com.example.OnlineBanking.repository;

import com.example.OnlineBanking.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ExpenseRepo extends JpaRepository<Expense, Long> {}

