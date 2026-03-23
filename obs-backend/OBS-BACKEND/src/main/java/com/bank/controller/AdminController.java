package com.bank.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.bank.model.User;
import com.bank.model.Transaction;
import com.bank.service.UserService;
import com.bank.service.TransactionService;
import com.bank.dto.TransactionDTO;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/adminapi")
public class AdminController {
	@Autowired
	private UserService userService;

	@Autowired
	private TransactionService transactionService;

	// ✅ Admin Login
	@PostMapping("/login")
	public ResponseEntity<?> checkadminlogin(@RequestBody User u) {
		try{
			User admin = userService.login(u.getEmail(), u.getPassword());

			if (admin != null && "ADMIN".equals(admin.getRole())) {
				return ResponseEntity.status(200).body(admin);
			}else{
				return ResponseEntity.status(401).body("Admin Login Failed");
			}
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}

	// ✅ View All Users
	@GetMapping("/viewallusers")
	public ResponseEntity<?> viewallusers(){
		List<User> users = userService.getAllUsers();
		if (users.size() > 0) {
			return ResponseEntity.status(200).body(users);
		}else {
			return ResponseEntity.status(404).body("User Data Not Found");
		}
	}
	// ✅ Block User
	@PostMapping("/blockuser")
	public ResponseEntity<String> blockUser(@RequestBody User u){
	    try{
	        String msg = userService.blockUserByAccount(u.getAccountnumber());
	        return ResponseEntity.status(200).body(msg);
	    }catch(Exception e){
	        return ResponseEntity.status(500).body(e.getMessage());
	    }
	}
	@PostMapping("/unblockuser")
	public ResponseEntity<String> unblockUser(@RequestBody User u){
		try{
			String msg = userService.unblockUserByAccount(u.getAccountnumber());
			return ResponseEntity.status(200).body(msg);
		}catch(Exception e){
			return ResponseEntity.status(500).body(e.getMessage());
		}
	}
	// ✅ View All Transactions
	@GetMapping("/viewalltransactions")
	public ResponseEntity<?> viewalltransactions(){
		List<TransactionDTO> list = transactionService.getAllTransactions();
		if(list.size() > 0){
			return ResponseEntity.status(200).body(list);
		}else{
			return ResponseEntity.status(404).body("Transaction Data Not Found");
		}
	}
}