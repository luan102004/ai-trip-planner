"use client"
import React from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { ArrowDown, Globe2, Icon, Landmark, Plane, Send } from 'lucide-react'
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog'
import { useUser } from '@clerk/nextjs'
import { useRouter } from "next/navigation";


export const suggestions = [
    {
        title:'Tạo chuyến đi mới',
        icon:<Globe2 className='text-blue-600 h-5 w-5'/>
    },
    {
        title:'Gợi ý nơi để đi',
        icon:<Plane className='text-green-600 h-5 w-5'/>
    },
    {
        title:'Khám phá các địa điểm ít người biết',
        icon:<Landmark className='text-orange-500 h-5 w-5'/>
    },
    {
        title:'Điểm đến phiêu lưu',
        icon:<Globe2 className='text-yellow-600 h-5 w-5'/>
    },
]
function Hero() {

  const {user}=useUser();
  const router=useRouter();
  const onSend=()=>{
    if(!user){
      // Chuyển hướng đến trang đăng nhập nếu chưa đăng nhập
      router.push('/sign-in'); 
      return;
    }
    // Chuyển hướng đến trang Tạo chuyến đi mới
    router.push('/create-new-trip');
  }

  return (
    <div className='mt-24 flex justify-center'>
      {/* Nội dung chính */}
      <div className='max-w-3xl w-full text-center space-y-6 '>
        <h1 className='text-xl md:text-5xl font-bold'>
          Xin chào, tôi là <span className='text-primary'>Trợ lý Lập kế hoạch Du lịch</span> cá nhân của bạn
        </h1>
        <p className='text-lg text-gray-600'>
          Hãy cho tôi biết những gì bạn muốn, và tôi sẽ lo phần còn lại: Chuyến bay, Khách sạn, Lịch trình Du lịch — Tất cả chỉ trong vài giây
        </p>
      
        {/* Hộp nhập liệu */}
        <div >
          <div className='border rounded-2xl p-4 relative'>
          <Textarea
            // Đã dịch placeholder
            placeholder='Lên kế hoạch cho chuyến đi 5 ngày của tôi đến Paris, Pháp' 
            className='w-full h-28 bg-white/80 border rounded-xl p-4 shadow-md focus-visible:ring-2 focus-visible:ring-primary resize-none'
          />
          <Button size={'icon'} className='absolute bottom-6 right-6' onClick={()=>onSend()}>
            <Send className='h-4 w-4'/>
          </Button>
          </div>
        </div>

        {/* Danh sách gợi ý */}
        <div className='flex gap-5'>
            {suggestions.map((suggestions, index) => (
                <div key={index} className='inline-flex items-center gap-2 border px-4 py-2 rounded-full text-sm text-gray-600 hover:scale-105 transition-all cursor-pointer mb-2 mr-2 hover:bg-primary hover:text-white'>
                    {suggestions.icon}
                    <h2 className='text-sm'>{suggestions.title}</h2>
                </div>
            ))}
        </div>
        <div className='flex items-center justify-center flex-col'>
        <h2 className='my-7 mt-14 flex gap-2 text-center'>Chưa biết bắt đầu từ đâu? <strong>Xem cách hoạt động ở đây nhá </strong><ArrowDown/></h2>

        {/* Phần video */}
       <HeroVideoDialog
          className="block dark:hidden"
          animationStyle="from-center"
          // Đã cập nhật link src video mô phỏng (ví dụ)
          videoSrc="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" 
          thumbnailSrc="https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png" // Thay bằng ảnh thumbnail hợp lý
          thumbnailAlt="Video Hướng dẫn"
        />
        </div>
      </div>
    </div>
  )
}

export default Hero