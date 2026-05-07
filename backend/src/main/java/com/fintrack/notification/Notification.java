package com.fintrack.notification;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name="notifications")
public class Notification {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(name="user_id", nullable=false) private Long userId;
    @Column(nullable=false) private String title;
    private String body;
    @Column(name="is_read") private Boolean read = false;
    @Column(name="created_at") private Instant createdAt = Instant.now();

    public Long getId(){return id;} public void setId(Long i){this.id=i;}
    public Long getUserId(){return userId;} public void setUserId(Long u){this.userId=u;}
    public String getTitle(){return title;} public void setTitle(String t){this.title=t;}
    public String getBody(){return body;} public void setBody(String b){this.body=b;}
    public Boolean getRead(){return read;} public void setRead(Boolean r){this.read=r;}
    public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant c){this.createdAt=c;}
}