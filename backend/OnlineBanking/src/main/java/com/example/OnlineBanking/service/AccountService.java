package com.example.OnlineBanking.service;

import com.example.OnlineBanking.model.Account;
import com.example.OnlineBanking.model.Transaction;
import com.example.OnlineBanking.repository.AccountRepository;
import com.example.OnlineBanking.repository.TransactionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
public class AccountService {

    @Autowired
    private AccountRepository accountRepo;

    @Autowired
    private TransactionRepo transactionRepo;


    public Account createAccount(Account account) {

        String accountNumber = generateAccountNumber();
        account.setAccountNumber(Long.valueOf(accountNumber));
        account.setBalance(Double.parseDouble(String.valueOf(account.getBalance())));
        return accountRepo.save(account);
    }

    private String generateAccountNumber() {
        Random random = new Random();
        long number = 1000000000L + (long)(random.nextDouble() * 9000000000L);

        return String.valueOf(number);
    }

    public void deposit(Long accountNumber, double amount) {
        Optional<Account> accountOpt = accountRepo.findByAccountNumber(accountNumber);

        if (accountOpt.isPresent()) {
            Account acc = accountOpt.get();
            acc.setBalance(acc.getBalance() + amount);
            accountRepo.save(acc);

            Transaction tx = new Transaction();
            tx.setAccountNumber(accountNumber);
            tx.setType("DEPOSIT");
            tx.setAmount(amount);
            tx.setTimestamp(LocalDateTime.now());
            tx.setDescription("Deposit of " + amount);
            transactionRepo.save(tx);
        } else {
            throw new RuntimeException("Account not found");
        }
    }


    public String transfer(Long fromAccountNumber, Long toAccountNumber, double amount) {
        Account fromAcc = accountRepo.findByAccountNumber(fromAccountNumber)
                .orElseThrow(() -> new RuntimeException("Sender account not found"));
        Account toAcc = accountRepo.findByAccountNumber(toAccountNumber)
                .orElseThrow(() -> new RuntimeException("Receiver account not found"));

        if (fromAcc.getBalance() < amount) {
           return "Insufficient balance";
        }

        // Deduct from sender
        fromAcc.setBalance(fromAcc.getBalance() - amount);
        accountRepo.save(fromAcc);

        // Credit to receiver
        toAcc.setBalance(toAcc.getBalance() + amount);
        accountRepo.save(toAcc);

        LocalDateTime now = LocalDateTime.now();

        // Record debit transaction for sender
        Transaction senderTx = new Transaction();
        senderTx.setAccountNumber(fromAccountNumber);
        senderTx.setType("TRANSFER_OUT");
        senderTx.setAmount(amount);
        senderTx.setTimestamp(now);
        senderTx.setDescription("Transferred " + amount + " to account " + toAccountNumber);
        transactionRepo.save(senderTx);

        // Record credit transaction for receiver
        Transaction receiverTx = new Transaction();
        receiverTx.setAccountNumber(toAccountNumber);
        receiverTx.setType("TRANSFER_IN");
        receiverTx.setAmount(amount);
        receiverTx.setTimestamp(now);
        receiverTx.setDescription("Received " + amount + " from account " + fromAccountNumber);
        transactionRepo.save(receiverTx);

        return "Transfer successful";
    }


    public double getBalance(Long accountNumber) {
        Account account = accountRepo.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        return account.getBalance();
    }

    public void withdraw(Long accountNumber, double amount) {
        Account acc = accountRepo.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (acc.getBalance() < amount) {
            throw new RuntimeException("Insufficient balance");
        }

        acc.setBalance(acc.getBalance() - amount);
        accountRepo.save(acc);

        Transaction tx = new Transaction();
        tx.setAccountNumber(accountNumber);
        tx.setType("WITHDRAW");
        tx.setAmount(amount);
        tx.setTimestamp(LocalDateTime.now());
        tx.setDescription("Withdrawal of " + amount);
        transactionRepo.save(tx);
    }

    public List<Transaction> getTransactionsByAccountNumber(Long accountNumber) {
        return transactionRepo.findByAccountNumber(accountNumber);
    }
}
