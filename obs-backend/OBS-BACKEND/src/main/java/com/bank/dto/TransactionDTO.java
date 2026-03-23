package com.bank.dto;

public class TransactionDTO {

    private int id;   // ✅ IMPORTANT (int use chey)
    private String senderAccount;
    private String receiverAccount;
    private String type;
    private double amount;

    // getters & setters

    public int getId() {
        return id;
    }

    public void setId(int id) {   // ✅ THIS MUST EXIST
        this.id = id;
    }

    public String getSenderAccount() {
        return senderAccount;
    }

    public void setSenderAccount(String senderAccount) {
        this.senderAccount = senderAccount;
    }

    public String getReceiverAccount() {
        return receiverAccount;
    }

    public void setReceiverAccount(String receiverAccount) {
        this.receiverAccount = receiverAccount;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }
}