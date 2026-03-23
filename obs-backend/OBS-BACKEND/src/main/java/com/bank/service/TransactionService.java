package com.bank.service;

import java.util.List;
import com.bank.model.Transaction;
import com.bank.dto.TransactionDTO;

public interface TransactionService {

    public String deposit(int userId, double amount);

    public String transfer(int senderId, int receiverId, double amount);

    public List<Transaction> getTransactions(int userId);

    public List<TransactionDTO> getAllTransactions(); // ✅ ONLY THIS
}