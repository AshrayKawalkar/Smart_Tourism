package com.Ashray.Smart_Tourism;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.web.config.EnableSpringDataWebSupport;

@SpringBootApplication
@EnableSpringDataWebSupport(pageSerializationMode = EnableSpringDataWebSupport.PageSerializationMode.VIA_DTO)
public class SmartTourismApplication {

	public static void main(String[] args) {

		SpringApplication.run(SmartTourismApplication.class, args);
	}

}
