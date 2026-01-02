package com.example.OnlineBanking.controller;

import com.example.OnlineBanking.model.Account;
import com.example.OnlineBanking.model.Transaction;
import com.example.OnlineBanking.service.AccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200")
public class AccountController {

    @Autowired
    private AccountService accountService;

    @PostMapping("/accounts")
    public Account createAccount(@RequestBody Account account) {
        return accountService.createAccount(account);
    }

    @PostMapping("/deposit")
    public String deposit(@RequestParam Long accountNumber, @RequestParam double depositAmount) {
        accountService.deposit(accountNumber, depositAmount);
        return "Deposit successful";
    }

    @PostMapping("/transfer")
    public String transfer(@RequestParam Long fromAccountNumber,
                           @RequestParam Long toAccountNumber,
                           @RequestParam double transferAmount) {
        return accountService.transfer(fromAccountNumber, toAccountNumber, transferAmount);
    }

    @GetMapping("/balance")
    public double getBalance(@RequestParam Long accountNumber) {
        return accountService.getBalance(accountNumber);
    }

    @PostMapping("/withdraw")
    public String withdraw(@RequestParam Long accountNumber, @RequestParam double withdrawAmount) {
        accountService.withdraw(accountNumber, withdrawAmount);
        return "Withdrawal successful";
    }

    @GetMapping("/transactions")
    public ResponseEntity<?> getTransactions(@RequestParam Long accountNumber) {
        List<Transaction> transactions = accountService.getTransactionsByAccountNumber(accountNumber);

        if (transactions.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("No transactions found for account number: " + accountNumber);
        }

        return ResponseEntity.ok(transactions);
    }
}
