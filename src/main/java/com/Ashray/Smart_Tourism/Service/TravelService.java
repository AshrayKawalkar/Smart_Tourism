package com.Ashray.Smart_Tourism.Service;

import com.Ashray.Smart_Tourism.DTO.TravelRequest;
import com.Ashray.Smart_Tourism.DTO.TravelResponce;
import com.Ashray.Smart_Tourism.Model.TravelPlan;
import com.Ashray.Smart_Tourism.Repository.TravelPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TravelService {

    @Autowired
    private AiService aiService;
    @Autowired
    private TravelPlanRepository travelPlanRepository;

    public TravelResponce createPlan(TravelRequest travelRequest) {

       TravelResponce responce  = aiService.generateItinery(travelRequest);


        TravelPlan plan = new TravelPlan();

        plan.setLocation(travelRequest.getLocation());
        plan.setBudget(travelRequest.getBudget());
        plan.setIntrests(travelRequest.getIntrests());
        plan.setDays(travelRequest.getDays());


        plan.setItinerary(responce.getItinerary());
        plan.setEstimatedCost(responce.getEstimatedCost());
        plan.setTips(responce.getTips());
        plan.setFood(responce.getFood());

        plan.setCreatedAt(LocalDateTime.now());

        travelPlanRepository.save(plan);

return responce;

    }

    public Page<TravelPlan> getPlans(Pageable pageable) {
        return travelPlanRepository.findAll(pageable);
    }


}
