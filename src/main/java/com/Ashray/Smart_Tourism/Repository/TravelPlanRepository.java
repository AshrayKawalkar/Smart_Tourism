package com.Ashray.Smart_Tourism.Repository;

import com.Ashray.Smart_Tourism.Model.TravelPlan;
import com.Ashray.Smart_Tourism.Model.UserData;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TravelPlanRepository extends JpaRepository<TravelPlan, Long> {
    Page<TravelPlan> findByUser(UserData user, Pageable pageable);
}
