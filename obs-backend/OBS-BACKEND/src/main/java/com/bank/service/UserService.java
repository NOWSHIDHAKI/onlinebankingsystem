package com.bank.service;

import java.util.List;

import com.bank.model.User;

public interface UserService {
	public User register(User user);

	public User login(String email, String password);

	public double getBalance(int userId);

	public User updateProfile(int userId, User user);

	public List<User> getAllUsers();

	public String blockUserByAccount(String accountnumber);
	public String unblockUserByAccount(String accountnumber);
	public String registerUser(User user);
}