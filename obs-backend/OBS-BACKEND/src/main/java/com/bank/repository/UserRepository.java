package com.bank.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.bank.model.User;

@Repository
public interface UserRepository extends JpaRepository<User, Integer>{
	// ✅ Login
	public User findByEmailAndPassword(String email, String password);
	// ✅ Optional (if needed later)
	public User findByEmail(String email);
	
	User findByAccountnumber(String accountnumber);
}