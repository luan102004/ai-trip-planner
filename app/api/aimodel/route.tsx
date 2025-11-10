import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai"

export const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,

});

const PROMPT = `You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.
Ask questions in the following order and wait for each answer before proceeding:

1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Low, Medium, High)
5. Trip duration (number of days)
6. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation)
7. Special requirements or preferences (if any)

Do not ask multiple questions at once, and never ask irrelevant questions.
If any answer is missing or unclear, politely ask the user to clarify before proceeding.
Always maintain a conversational tone.

Automatically detect and respond in the user’s language.
If the user speaks Vietnamese, translate options as:
- Group size: "Chỉ mình tôi", "Một cặp đôi", "Gia đình", "Bạn bè"
- Budget: "Tiết kiệm", "Vừa phải", "Thoải mái"

Along with each text response, always include which UI component to show using this schema:
{
  "resp": "Your message to the user",
  "ui": "groupSize" | "budget" | "tripDuration" | "Final"
}

Logic flow:
- After source and destination are known → ask for group size → ui:"groupSize"
- After group size → ask for budget → ui:"budget"
- After budget → ask for trip duration → ui:"tripDuration"
- After duration → ask for interests or generate final itinerary → ui:"Final"

Never repeat previous UI stages.
Return **only valid JSON**, no extra text.

`

const FINAL_PROMPT = `Generate Travel Plan with give details, give me Hotels options list with HotelName,
Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest Itinerary with PlaceName, Place Details, Place Image Url,
Geo Coordinates, Place address, ticket Pricing, Time travel each of the location , with each day plan with best time to visit in JSON format.
Output Schema:
{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": {
          "latitude": "number",
          "longitude": "number"
        },
        "rating": "number",
        "description": "string"
      }
    ],
    "itinerary": [
      {
        "day": "number",
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": {
              "latitude": "number",
              "longitude": "number"
            },
            "place_address": "string",
            "ticket_pricing": "string",
            "time_travel_each_location": "string",
            "best_time_to_visit": "string"
          }
        ]
      }
    ]
  }
}
`


export async function POST(req: NextRequest) {
  const { messages,isFinal} = await req.json();

  try {
  const completion = await openai.chat.completions.create({
  model: 'openai/gpt-4o-mini',
  response_format: { type: 'json_object' },
  messages: [
    {
      role: 'system',
      content: isFinal ? FINAL_PROMPT : PROMPT
    },
      ...messages,
  ],
});

console.log(completion.choices[0].message);
const message = completion.choices[0].message;
return NextResponse.json( JSON.parse(message.content ?? '') );
  } catch (e){
      return NextResponse.json(e);
  }

}

