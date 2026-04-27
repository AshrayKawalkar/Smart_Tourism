package com.Ashray.Smart_Tourism.Controller;

import com.Ashray.Smart_Tourism.DTO.TravelRequest;
import com.Ashray.Smart_Tourism.DTO.TravelResponce;
import com.Ashray.Smart_Tourism.Service.AiService;
import com.Ashray.Smart_Tourism.Service.TravelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/travel")
public class TravelController {
    @Autowired
    private TravelService travelService;


    @PostMapping(value = "/plan" )
    public TravelResponce cratePlan(@RequestBody TravelRequest travelRequest) {

     return   travelService.createPlan(travelRequest);

    }
}
