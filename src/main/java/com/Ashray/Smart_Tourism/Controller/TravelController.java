package com.Ashray.Smart_Tourism.Controller;

import com.Ashray.Smart_Tourism.DTO.TravelRequest;
import com.Ashray.Smart_Tourism.DTO.TravelResponce;
import com.Ashray.Smart_Tourism.Model.TravelPlan;
import com.Ashray.Smart_Tourism.Service.AiService;
import com.Ashray.Smart_Tourism.Service.TravelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/travel")
public class TravelController {
    @Autowired
    private TravelService travelService;


    @PostMapping(value = "/plan" )
    public TravelResponce cratePlan(@RequestBody TravelRequest travelRequest) {

     return   travelService.createPlan(travelRequest);

    }

    @GetMapping("/history")
   public ResponseEntity<Page<TravelPlan>> getHistory(Pageable pageable) {

        Page<TravelPlan> plans = this.travelService.getPlans(pageable);

        return  new ResponseEntity<>(plans, HttpStatus.OK);
    }

}

