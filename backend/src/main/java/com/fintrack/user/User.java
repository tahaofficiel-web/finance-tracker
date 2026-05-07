package com.fintrack.user;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "users")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false) private String email;
    @Column(nullable = false) private String password;
    private String name;
    private String country;
    @Column(name = "monthly_income") private Double monthlyIncome = 0.0;
    @Column(name = "created_at") private Instant createdAt = Instant.now();

    public Long getId() { return id; } public void setId(Long id){this.id=id;}
    public String getEmail(){return email;} public void setEmail(String e){this.email=e;}
    public String getPassword(){return password;} public void setPassword(String p){this.password=p;}
    public String getName(){return name;} public void setName(String n){this.name=n;}
    public String getCountry(){return country;} public void setCountry(String c){this.country=c;}
    public Double getMonthlyIncome(){return monthlyIncome;} public void setMonthlyIncome(Double m){this.monthlyIncome=m;}
    public Instant getCreatedAt(){return createdAt;}
}