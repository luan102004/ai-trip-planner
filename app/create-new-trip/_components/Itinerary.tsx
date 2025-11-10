import React from 'react'
import { Timeline } from "@/components/ui/timeline";
import { Clock, ExternalLink,  Star, Ticket, Wallet } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import HotelCardItem from './HotelCardItem';
import PlaceCardItem from './PlaceCardItem';
const TRIP_DATA = {

        "destination": "Đà Nẵng",
        "duration": "3 ngày",
        "origin": "Nha Trang",
        "budget": "Vừa phải",
        "group_size": "5-10 người",
        "hotels": [
            {
                "hotel_name": "Khách sạn Grand Mercure Danang",
                "hotel_address": "101 Hồ Nghinh, Sơn Trà, Đà Nẵng",
                "price_per_night": "1,500,000 VNĐ",
                "hotel_image_url": "https://example.com/image1.jpg",
                "geo_coordinates": {
                    "latitude": 16.0513,
                    "longitude": 108.2135
                },
                "rating": 4.5,
                "description": "Khách sạn sang trọng bên bờ biển My Khe, gần các địa điểm tham quan nổi tiếng."
            },
            {
                "hotel_name": "Khách sạn Novotel Danang Premier Han River",
                "hotel_address": "36 Bạch Đằng, Hải Châu, Đà Nẵng",
                "price_per_night": "1,800,000 VNĐ",
                "hotel_image_url": "https://example.com/image2.jpg",
                "geo_coordinates": {
                    "latitude": 16.0651,
                    "longitude": 108.2115
                },
                "rating": 4.7,
                "description": "Khách sạn hiện đại với tầm nhìn ra sông Hàn, gần trung tâm thành phố."
            },
            {
                "hotel_name": "Khách sạn Mercure Danang French Village Bana Hills",
                "hotel_address": "Bà Nà Hill, Hòa Vang, Đà Nẵng",
                "price_per_night": "2,000,000 VNĐ",
                "hotel_image_url": "https://example.com/image3.jpg",
                "geo_coordinates": {
                    "latitude": 15.9763,
                    "longitude": 108.4742
                },
                "rating": 4.6,
                "description": "Khách sạn đẹp như cổ tích trên Bà Nà, gần các điểm tham quan nổi tiếng."
            }
        ],
        "itinerary": [
            {
                "day": 1,
                "day_plan": "Khởi hành từ Nha Trang đến Đà Nẵng và khám phá bãi biển Mỹ Khê.",
                "best_time_to_visit_day": "Buổi chiều",
                "activities": [
                    {
                        "place_name": "Bãi biển Mỹ Khê",
                        "place_details": "Một trong những bãi biển đẹp nhất Đà Nẵng, nổi tiếng với cát trắng và nước trong.",
                        "place_image_url": "https://example.com/place1.jpg",
                        "geo_coordinates": {
                            "latitude": 16.0525,
                            "longitude": 108.2435
                        },
                        "place_address": "Bãi biển Mỹ Khê, Sơn Trà, Đà Nẵng",
                        "ticket_pricing": "Miễn phí",
                        "time_travel_each_location": "30 phút từ trung tâm thành phố",
                        "best_time_to_visit": "Buổi chiều"
                    }
                ]
            },
            {
                "day": 2,
                "day_plan": "Tham quan Bà Nà Hills và Cầu Vàng.",
                "best_time_to_visit_day": "Buổi sáng",
                "activities": [
                    {
                        "place_name": "Bà Nà Hills",
                        "place_details": "Khu du lịch nổi tiếng với cáp treo dài nhất thế giới và cảnh quan tuyệt đẹp.",
                        "place_image_url": "https://example.com/place2.jpg",
                        "geo_coordinates": {
                            "latitude": 15.977,
                            "longitude": 108.4452
                        },
                        "place_address": "Bà Nà Hills, Hòa Vang, Đà Nẵng",
                        "ticket_pricing": "750,000 VNĐ/người",
                        "time_travel_each_location": "60 phút từ thành phố",
                        "best_time_to_visit": "Buổi sáng"
                    },
                    {
                        "place_name": "Cầu Vàng",
                        "place_details": "Cây cầu nổi tiếng với 2 bàn tay khổng lồ, nằm trong khu Bà Nà Hills.",
                        "place_image_url": "https://example.com/place3.jpg",
                        "geo_coordinates": {
                            "latitude": 15.9728,
                            "longitude": 108.4452
                        },
                        "place_address": "Bà Nà Hills, Hòa Vang, Đà Nẵng",
                        "ticket_pricing": "Đã bao gồm trong vé vào Bà Nà",
                        "time_travel_each_location": "2 phút đi bộ trong Bà Nà",
                        "best_time_to_visit": "Buổi sáng"
                    }
                ]
            },
            {
                "day": 3,
                "day_plan": "Khám phá trung tâm thành phố Đà Nẵng và cầu Rồng.",
                "best_time_to_visit_day": "Buổi tối",
                "activities": [
                    {
                        "place_name": "Cầu Rồng",
                        "place_details": "Cầu nổi bật với thiết kế hình rồng và màn phun lửa vào cuối tuần.",
                        "place_image_url": "https://example.com/place4.jpg",
                        "geo_coordinates": {
                            "latitude": 16.0583,
                            "longitude": 108.2243
                        },
                        "place_address": "Cầu Rồng, Hải Châu, Đà Nẵng",
                        "ticket_pricing": "Miễn phí",
                        "time_travel_each_location": "10 phút từ trung tâm thành phố",
                        "best_time_to_visit": "Buổi tối"
                    },
                    {
                        "place_name": "Chợ Hàn",
                        "place_details": "Chợ nổi tiếng với các đặc sản Đà Nẵng và quà lưu niệm.",
                        "place_image_url": "https://example.com/place5.jpg",
                        "geo_coordinates": {
                            "latitude": 16.0552,
                            "longitude": 108.2213
                        },
                        "place_address": "Chợ Hàn, Hải Châu, Đà Nẵng",
                        "ticket_pricing": "Miễn phí",
                        "time_travel_each_location": "5 phút từ cầu Rồng",
                        "best_time_to_visit": "Buổi tối"
                    }
                ]
            }
        ]
    }


function Itinerary() {
   const data = [
    {
      title: "Khách sạn được đề xuất",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TRIP_DATA.hotels.map((hotel, index) => (   
              <HotelCardItem key={index} hotel={hotel}/>
            ))}
        </div>
      ),
    },
   ...TRIP_DATA?.itinerary.map((dayData, dayIndex) => ({ // Thêm dayIndex
  title: `Day ${dayData?.day}`,
  content: (
    // Thêm key={dayIndex} cho thẻ div cha (giải quyết lỗi warning 'key' prop)
    <div key={dayIndex}> 
      <p>Thời điểm tuyệt vời để đi nhất: {dayData?.best_time_to_visit_day}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dayData?.activities.map((activity, index) => (
          <PlaceCardItem key={index} activity={activity} />
        ))}
      </div>
    </div>
  )
}))

  ];
  return (
    <div className="relative w-full h-[83vh] overflow-auto">
      <Timeline data={data} tripData={TRIP_DATA}/>
    </div>
  );
}

export default Itinerary
