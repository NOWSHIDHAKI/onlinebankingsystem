package com.bank.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bank.model.Transaction;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Integer>{
	// ✅ Get user transactions (sent or received)
	public List<Transaction> findBySenderIdOrReceiverId(int senderId, int receiverId);
}