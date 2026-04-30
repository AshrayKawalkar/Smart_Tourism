package com.Ashray.Smart_Tourism.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class TravelPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String location;
    private String budget;
    private String intrests;
    private int days;
    @Column(length = 5000)
    private String itinerary;
    private String estimatedCost;
    @Column(length = 5000)
    private String tips;
    @Column(length = 5000)
    private String food;
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private UserData user;
}
