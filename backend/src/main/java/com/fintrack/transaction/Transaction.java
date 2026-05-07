package com.fintrack.transaction;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "transactions")
public class Transaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name = "user_id", nullable = false) private Long userId;
    @Column(nullable = false) private String name;
    @Column(nullable = false) private String category;
    @Column(nullable = false) private Double amount;
    @Column(nullable = false) private String type; // income | expense
    @Column(name = "tx_date", nullable = false) private LocalDate date;

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public Long getUserId(){return userId;} public void setUserId(Long u){this.userId=u;}
    public String getName(){return name;} public void setName(String n){this.name=n;}
    public String getCategory(){return category;} public void setCategory(String c){this.category=c;}
    public Double getAmount(){return amount;} public void setAmount(Double a){this.amount=a;}
    public String getType(){return type;} public void setType(String t){this.type=t;}
    public LocalDate getDate(){return date;} public void setDate(LocalDate d){this.date=d;}
}