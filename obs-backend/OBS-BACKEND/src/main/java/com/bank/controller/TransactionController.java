package com.bank.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.bank.model.Transaction;
import com.bank.service.TransactionService;

@RestController
@RequestMapping("transactionapi")
@CrossOrigin("*")
public class TransactionController{
	@Autowired
	private TransactionService transactionService;
	// ✅ Deposit
	@PostMapping("/deposit")
	public ResponseEntity<?> deposit(@RequestBody Transaction t){
		try{
			String msg = transactionService.deposit(t.getReceiverId(), t.getAmount());
			return ResponseEntity.status(200).body(msg);
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}
	// ✅ Transfer
	@PostMapping("/transfer")
	public ResponseEntity<?> transfer(@RequestBody Transaction t){
		try{
			String msg = transactionService.transfer(
					t.getSenderId(),
					t.getReceiverId(),
					t.getAmount()
			);
			return ResponseEntity.status(200).body(msg);
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}
	// ✅ Transaction History
	@PostMapping("/history")
	public ResponseEntity<?> history(@RequestBody Transaction t){
		List<Transaction> list = transactionService.getTransactions(t.getReceiverId());

		if(list.size() > 0){
			return ResponseEntity.status(200).body(list);
		}else{
			return ResponseEntity.status(404).body("No Transactions Found");
		}
	}
}