package com.fintrack.budget;

import jakarta.persistence.*;

@Entity @Table(name = "budgets")
public class Budget {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name="user_id", nullable=false) private Long userId;
    @Column(nullable=false) private String category;
    @Column(name="monthly_limit", nullable=false) private Double limit;

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public Long getUserId(){return userId;} public void setUserId(Long u){this.userId=u;}
    public String getCategory(){return category;} public void setCategory(String c){this.category=c;}
    public Double getLimit(){return limit;} public void setLimit(Double l){this.limit=l;}
}