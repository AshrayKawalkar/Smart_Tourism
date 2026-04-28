package com.Ashray.Smart_Tourism.Model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class UserData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;

    @Column(unique = true, nullable = false )
    private String email;
    private String password;
}
