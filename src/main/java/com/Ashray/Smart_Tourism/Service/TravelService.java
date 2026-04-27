package com.Ashray.Smart_Tourism.Service;

import com.Ashray.Smart_Tourism.DTO.TravelRequest;
import com.Ashray.Smart_Tourism.DTO.TravelResponce;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TravelService {

    @Autowired
    private AiService aiService;

    public TravelResponce createPlan(TravelRequest travelRequest) {

        return aiService.generateItinery(travelRequest);
    }
}
