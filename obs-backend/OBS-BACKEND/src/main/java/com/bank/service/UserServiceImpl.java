package com.bank.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bank.model.User;
import com.bank.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService{
	@Autowired
	private UserRepository userRepository;

	// ✅ Register
	@Override
	public User register(User user){
		user.setRole("USER");
		user.setStatus("ACTIVE");
		user.setBalance(0);
		return userRepository.save(user);
	}

	// ✅ Login
	@Override
	public User login(String email, String password){
		return userRepository.findByEmailAndPassword(email, password);
	}

	// ✅ Get Balance
	@Override
	public double getBalance(int userId){
		User user = userRepository.findById(userId).orElse(null);

		if(user != null){
			return user.getBalance();
		}

		return 0;
	}

	// ✅ Update Profile
	@Override
	public User updateProfile(int userId, User newUser){
		User user = userRepository.findById(userId).orElse(null);

		if(user != null){
			user.setName(newUser.getName());
			user.setEmail(newUser.getEmail());
			return userRepository.save(user);
		}

		return null;
	}

	// ✅ Admin - Get All Users
	@Override
	public List<User> getAllUsers(){
		return userRepository.findAll();
	}
	// ✅ Admin - Block User
	@Override
	public String blockUserByAccount(String accountnumber) {

	    User user = userRepository.findByAccountnumber(accountnumber);

	    if(user == null){
	        return "User Not Found";
	    }

	    user.setStatus("BLOCKED");
	    userRepository.save(user);

	    return "User Blocked Successfully";
	}

	@Override
	public String unblockUserByAccount(String accountnumber) {

	    User user = userRepository.findByAccountnumber(accountnumber);

	    if(user == null){
	        return "User Not Found";
	    }

	    user.setStatus("ACTIVE");
	    userRepository.save(user);

	    return "User Unblocked Successfully";
	}	
	@Override
	public String registerUser(User user) {

	    // check email already exists
	    if(userRepository.findByEmail(user.getEmail()) != null) {
	        throw new RuntimeException("Email already exists");
	    }

	    // check account number exists
	    if(userRepository.findByAccountnumber(user.getAccountnumber()) != null) {
	        throw new RuntimeException("Account number already exists");
	    }

	    // default values
	    user.setBalance(0);
	    user.setRole("USER");
	    user.setStatus("ACTIVE");

	    userRepository.save(user);

	    return "User Registered Successfully";
	}
}