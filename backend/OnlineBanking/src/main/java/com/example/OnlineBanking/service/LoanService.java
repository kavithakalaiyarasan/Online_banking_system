package com.example.OnlineBanking.service;

import com.example.OnlineBanking.model.Loan;
import com.example.OnlineBanking.repository.LoanRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LoanService {

    @Autowired
    private LoanRepo loanRepository;

    public Loan applyLoan(Loan loan) {
        loan.setStatus("Pending");
        return loanRepository.save(loan);
    }

    public List<Loan> getAllLoans() {
        return loanRepository.findAll();
    }
}