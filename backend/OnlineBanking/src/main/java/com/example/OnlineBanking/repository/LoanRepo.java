package com.example.OnlineBanking.repository;

import com.example.OnlineBanking.model.Loan;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoanRepo extends JpaRepository<Loan, Long> {
}
