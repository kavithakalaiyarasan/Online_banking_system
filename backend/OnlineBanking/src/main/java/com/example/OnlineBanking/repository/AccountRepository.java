package com.example.OnlineBanking.repository;

import com.example.OnlineBanking.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AccountRepository extends JpaRepository<Account, Long> {
    Optional<Account> findByAccountNumber(Long accountNumber);
    Optional<Account> findByMobile(String mobile);
    Optional<Account> findByEmail(String email);
}
