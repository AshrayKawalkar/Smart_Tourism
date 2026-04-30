package com.Ashray.Smart_Tourism.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.Ashray.Smart_Tourism.DTO.TravelRequest;
import com.Ashray.Smart_Tourism.DTO.TravelResponce;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.util.Map;

@Service
public class AiService {

    private static final Logger logger = LoggerFactory.getLogger(AiService.class);

    private final WebClient webClient;

    @Value("${gemini.api.url}")
    private  String geminiApiUrl;
    @Value("${gemini.api.key}")
    private String geminiApiKey;


    public AiService(WebClient.Builder webClientBuilder) {
        this.webClient = webClientBuilder.build();

    }


    public TravelResponce generateItinery(TravelRequest travelRequest) {

        logger.info("Received request for location : {}", travelRequest.getLocation());
        String prompt = buildPrompt(travelRequest);

        Map<String, Object> requestBody = Map.of(
                "contents", new Object[]{
                        Map.of(
                                "parts", new Object[]{
                                        Map.of(
                                                "text", prompt
                                        )
                                }
                        )
                }
        );
        try {
            logger.info("Calling Gemini API....");

            String response = webClient.post()
                    .uri(geminiApiUrl + "?key=" + geminiApiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            logger.info("AI response received successfully");

            return extractedResponseContent(response);
        } catch (Exception e) {

            logger.error("Error while calling Gemini API " , e);

            throw new RuntimeException("Failed to generate itinerary. Please try again later.");
        }


    }

    private TravelResponce extractedResponseContent(String response) {
        try {
            ObjectMapper objectMapper = new ObjectMapper();
            JsonNode rootNode = objectMapper.readTree(response);

            String text = rootNode.path("candidates")
                    .get(0)
                    .path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();


            text = text.trim();

            // If AI adds extra text before JSON → fix
            if (!text.startsWith("{")) {
                text = text.substring(text.indexOf("{"));
            }

            JsonNode json = objectMapper.readTree(text);

            return new TravelResponce(
                    json.path("itinerary").asText("No itinerary available"),
                    json.path("estimatedCost").asText("Not available"),
                    json.path("tips").asText("No tips available"),
                    json.path("food").asText("No food data available")
            );

        } catch (Exception e) {


            return new TravelResponce(
                    "Unable to generate itinerary at the moment",
                    "",
                    "Please try again later",
                    ""
            );
        }
    }




    private String buildPrompt(TravelRequest travelRequest) {

        StringBuilder prompt = new StringBuilder();

        prompt.append("Create a ")
                .append(travelRequest.getDays())
                .append("-day travel itinerary for ")
                .append(travelRequest.getLocation())
                .append(". ");

        prompt.append("Budget: ").append(travelRequest.getBudget()).append(". ");
        prompt.append("Interests: ").append(travelRequest.getIntrests()).append(". ");


        prompt.append("\n\nCRITICAL INSTRUCTION: ALL costs, prices, and budget estimates MUST be exclusively in Indian Rupees (INR / ₹). Do NOT use USD, IDR, or any other currency. Convert all local prices to INR.\n");
        prompt.append("\nIMPORTANT: Respond ONLY in valid JSON format. Do NOT add extra text.\n");

        prompt.append("{\n");
        prompt.append("  \"itinerary\": \"Day-wise plan\",\n");
        prompt.append("  \"estimatedCost\": \"Total estimated cost exclusively in INR (₹)\",\n");
        prompt.append("  \"tips\": \"Travel tips\",\n");
        prompt.append("  \"food\": \"Food recommendations\"\n");
        prompt.append("}");

        return prompt.toString();
    }
}
