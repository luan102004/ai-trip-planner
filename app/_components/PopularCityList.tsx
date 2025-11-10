"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function PopularCityList() {
  const cards = data.map((card, index) => (
    // Đảm bảo Card component được truyền props chính xác
    <Card key={card.src} card={card} index={index} /> 
  ));

  return (
    <div className="w-full h-full py-20">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-3xl font-bold text-neutral-800 dark:text-neutral-200 font-sans">
        Các Điểm Đến Phổ Biến Nhất
      </h2>
      <Carousel items={cards} />
    </div>
  );
}

// Giữ nguyên component mô phỏng (DummyContent) vì nó không ảnh hưởng đến giao diện chính
const DummyContent = () => {
  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={"dummy-content" + index}
            className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
          >
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
              <span className="font-bold text-neutral-700 dark:text-neutral-200">
                Quy tắc đầu tiên của câu lạc bộ Apple là bạn phải khoe khoang về câu lạc bộ Apple.
              </span>{" "}
              Ghi lại nhật ký, nhanh chóng ghi chú danh sách mua sắm và ghi chép tuyệt vời trong lớp học. Bạn muốn chuyển những ghi chú đó thành văn bản? Không vấn đề gì.
              Langotiya jeetu ka mara hua yaar sẵn sàng ghi lại mọi suy nghĩ.
            </p>
            <img
              src="https://assets.aceternity.com/macbook.png"
              alt="Macbook mockup from Aceternity UI"
              height="500"
              width="500"
              className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
            />
          </div>
        );
      })}
    </>
  );
};

// Dữ liệu đã được Việt hóa và cập nhật link ảnh (src) mới
const data = [
  {
    category: "Paris, Pháp",
    title: "Khám phá Thành phố Ánh sáng - Tháp Eiffel, Louvre & nhiều hơn nữa",
    // Link ảnh Unsplash đã rút gọn: Tháp Eiffel
    src: "https://assets.cityexperiences.com/wp-content/uploads/2023/01/eiffel-sunny-weather_sm.jpg", 
    content: "<Dummy Content/>",
  },
  {
    category: "New York, Mỹ",
    title: "Trải nghiệm NYC - Quảng trường Thời đại, Công viên Trung tâm, Broadway",
    // Link ảnh Unsplash đã rút gọn: Quảng trường Thời đại
    src: "https://images2.thanhnien.vn/528068263637045248/2024/10/23/h1-17296698285471664343899.png", 
    content: "<Dummy Content/>",
  },
  {
    category: "Tokyo, Nhật Bản",
    title: "Khám phá Tokyo - Shibuya, Hoa anh đào, Đền thờ",
    // Link ảnh Unsplash đã rút gọn: Tokyo
    src: "https://res.cloudinary.com/jnto/image/upload/w_720,h_480,c_fill,f_auto,fl_lossy,q_60/v1/media/filer_public/30/72/30721035-cb59-430d-bda7-ff9b82af085a/sakura-sensoji-1_bv88qe", 
    content: "<Dummy Content/>",
  },
  {
    category: "Rome, Ý",
    title: "Hành trình Xuyên lịch sử - Đấu trường La Mã, Vatican, Roman Forum",
    // Link ảnh Unsplash đã rút gọn: Đấu trường La Mã
    src: "https://ik.imagekit.io/tvlk/blog/2023/08/dau-truong-colosseum-5.jpg?tr=q-70,c-at_max,w-500,h-300,dpr-2",
    content: "<Dummy Content/>",
  },
  {
    category: "Dubai, UAE",
    title: "Sang trọng và Đổi mới - Tòa nhà Burj Khalifa, Tour Sa mạc Safari",
    // Link ảnh Unsplash đã rút gọn: Burj Khalifa
    src: "https://saigontourist.net/media/private/TpMZ83/BZOi0X/64961b45.jpg", 
    content: "<Dummy Content/>",
  },
  {
    category: "Ấn Độ",
    title: "Khung cảnh Cảng biển - Nhà hát Opera, Bãi biển Bondi & Động vật hoang dã",
    // Link ảnh Unsplash đã rút gọn: Ấn Độ
    src: "https://media.gody.vn/images/sydney/nha-hat-opera-sydney-sydney-opera-house//0b3b8afd09656d33f4d2582f5d42f06f5f53b6fa.jpg", 
    content: "<Dummy Content/>",
  },
];