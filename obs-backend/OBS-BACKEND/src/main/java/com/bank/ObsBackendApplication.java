package com.bank;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ObsBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(ObsBackendApplication.class, args);
		System.out.println("Hi Bank...");
	}
}
