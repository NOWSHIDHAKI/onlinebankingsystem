package com.bank.service;

import java.time.LocalDateTime;
import java.util.ArrayList;   // ✅ IMPORTANT
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bank.model.Transaction;
import com.bank.model.User;
import com.bank.repository.TransactionRepository;
import com.bank.repository.UserRepository;
import com.bank.dto.TransactionDTO; // ✅ IMPORTANT

@Service
public class TransactionServiceImpl implements TransactionService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    // ✅ Deposit
    @Override
    public String deposit(int userId, double amount) {
        User user = userRepository.findById(userId).orElse(null);

        if (user != null) {
            user.setBalance(user.getBalance() + amount);
            userRepository.save(user);

            Transaction t = new Transaction();
            t.setReceiverId(userId);
            t.setAmount(amount);
            t.setType("DEPOSIT");
            t.setStatus("SUCCESS");
            t.setCreatedAt(LocalDateTime.now());

            transactionRepository.save(t);

            return "Amount Deposited Successfully";
        }

        return "User Not Found";
    }

    // ✅ Transfer
    @Override
    public String transfer(int senderId, int receiverId, double amount) {
        User sender = userRepository.findById(senderId).orElse(null);
        User receiver = userRepository.findById(receiverId).orElse(null);

        if (sender == null || receiver == null) {
            return "User Not Found";
        }

        if (sender.getBalance() < amount) {
            return "Insufficient Balance";
        }

        sender.setBalance(sender.getBalance() - amount);
        receiver.setBalance(receiver.getBalance() + amount);

        userRepository.save(sender);
        userRepository.save(receiver);

        Transaction t = new Transaction();
        t.setSenderId(senderId);
        t.setReceiverId(receiverId);
        t.setAmount(amount);
        t.setType("TRANSFER");
        t.setStatus("SUCCESS");
        t.setCreatedAt(LocalDateTime.now());

        transactionRepository.save(t);

        return "Transfer Successful";
    }

    // ✅ User Transaction History
    @Override
    public List<Transaction> getTransactions(int userId) {
        return transactionRepository.findBySenderIdOrReceiverId(userId, userId);
    }

    // ✅ Admin - All Transactions (DTO version)
    @Override
    public List<TransactionDTO> getAllTransactions() {

        List<Transaction> list = transactionRepository.findAll();
        List<TransactionDTO> result = new ArrayList<>();

        for (Transaction t : list) {
            TransactionDTO dto = new TransactionDTO();

            dto.setId(t.getId());
            dto.setAmount(t.getAmount());
            dto.setType(t.getType());

            // Sender
            if (t.getSenderId() != null) {
                User sender = userRepository.findById(t.getSenderId()).orElse(null);
                dto.setSenderAccount(sender != null ? sender.getAccountnumber() : null);
            } else {
                dto.setSenderAccount(null);
            }

            // Receiver
            if (t.getReceiverId() != null) {
                User receiver = userRepository.findById(t.getReceiverId()).orElse(null);
                dto.setReceiverAccount(receiver != null ? receiver.getAccountnumber() : null);
            } else {
                dto.setReceiverAccount(null);
            }

            result.add(dto);
        }

        return result;
    }
}