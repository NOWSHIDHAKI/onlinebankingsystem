package com.bank.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bank.model.User;
import com.bank.service.UserService;
import com.bank.service.TransactionService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/userapi")
public class UserController {

	@Autowired
	private UserService userService;
	
	@Autowired
	private TransactionService transactionService; 
	
	@PostMapping("/register")
	public ResponseEntity<?> register(@RequestBody User u){
		try {
			User user = userService.register(u);
			return ResponseEntity.status(201).body(user);
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}

	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody User u){
		try{
			User user = userService.login(u.getEmail(), u.getPassword());
			if(user != null){
				return ResponseEntity.status(200).body(user);
			}else{
				return ResponseEntity.status(401).body("Login Failed");
			}
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}

	@GetMapping("/balance/{id}")
	public ResponseEntity<?> getBalance(@PathVariable int id){
		try{
			double balance = userService.getBalance(id);
			return ResponseEntity.status(200).body(balance);
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}

	@PutMapping("/update/{id}")
	public ResponseEntity<?> update(@PathVariable int id, @RequestBody User u){
		try{
			User user = userService.updateProfile(id, u);
			return ResponseEntity.status(200).body(user);
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}
	@PostMapping("/deposit")
	public ResponseEntity<?> deposit(@RequestBody Map<String, Object> data) {

	    try {
	        if(data.get("userId") == null || data.get("amount") == null){
	            return ResponseEntity.status(400).body("UserId or Amount Missing");
	        }

	        int userId = Integer.parseInt(data.get("userId").toString());
	        double amount = Double.parseDouble(data.get("amount").toString());

	        String result = transactionService.deposit(userId, amount);

	        return ResponseEntity.status(200).body(result);
	    }
	    catch(Exception e){
	        return ResponseEntity.status(500).body(e.getMessage());
	    }
	}
	@GetMapping("/transactions/{id}")
	public ResponseEntity<?> getTransactions(@PathVariable int id){
	    try{
	        return ResponseEntity.status(200).body(transactionService.getTransactions(id));
	    }
	    catch(Exception e){
	        return ResponseEntity.status(500).body(e.getMessage());
	    }
	}
	
}