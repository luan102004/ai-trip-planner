import { suggestions } from '@/app/_components/Hero'
import React from 'react'

function EmptyBoxState({onSelectOption}:any) {
  return (
    <div className='mt-7'>
      <h2 className='font-bold text-3xl text-center'> Bắt đầu lập kế hoạch <strong className='text-primary'>Chuyến đi</strong> mới bằng AI</h2>
      <p className='text-center text-gray-400 mt-2'>Khám phá các hành trình du lịch được cá nhân hóa, tìm các điểm đến tuyệt vời nhất và lên kế hoạch cho kỳ nghỉ mơ ước của bạn một cách dễ dàng với sức mạnh của AI. Hãy để trợ lý thông minh của chúng tôi làm công việc khó khăn trong khi bạn tận hưởng hành trình.</p>

      <div className='flex flex-col gap-5'>
                {suggestions.map((suggestions, index) => (
                    <div key={index} 
                    onClick={()=>onSelectOption(suggestions.title)}
                    className='inline-flex items-center gap-2 border px-4 py-2 rounded-xl p-5 text-sm text-gray-600 hover:scale-105 transition-all cursor-pointer mb-2 mr-2 hover:border-primary hover:text-primary'>
                        {suggestions.icon}
                        <h2 className='text-lg'>{suggestions.title}</h2>
                    </div>
                ))}
      </div>

    </div>
  )
}

export default EmptyBoxState