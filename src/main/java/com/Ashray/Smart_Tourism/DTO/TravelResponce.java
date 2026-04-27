package com.Ashray.Smart_Tourism.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class TravelResponce {

    private  String itinerary;
    private String estimatedCost;
    private String tips;
    private  String food;

}
