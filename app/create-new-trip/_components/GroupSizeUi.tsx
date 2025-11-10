import React from 'react'

export const SelectTravelesList = [
  {
    id: 1,
    title: 'Chỉ mình tôi',
    desc: 'Một người du lịch một mình khám phá',
    icon: '✈️',
    people: '1'
  },
  {
    id: 2,
    title: 'Một cặp đôi',
    desc: 'Hai người du lịch cùng nhau',
    icon: '🧑‍🤝‍🧑',
    people: '2 Người'
  },
  {
    id: 3,
    title: 'Gia đình',
    desc: 'Một nhóm những người yêu thích phiêu lưu',
    icon: '👨‍👩‍👧‍👦',
    people: '3 đến 5 Người'
  },
  {
    id: 4,
    title: 'Bạn bè',
    desc: 'Một nhóm những người tìm kiếm cảm giác mạnh',
    icon: '🧑‍🤝‍🧑',
    people: '5 đến 10 Người'
  }
]

function GroupSizeUi({onSelectedOption}:any) {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-2 items-center mt-1'>
      {SelectTravelesList.map((item,index) => (
        <div key={index} className='p-3 border rounded-2xl 
        bg-white hover:border-primary cursor-pointer'
        onClick={()=>onSelectedOption(item.title+":"+item.people)}
        > 
            <h2>{item.icon}</h2>
            <h2>{item.title}</h2>
        </div>
      ))}
    </div>
  )
}

export default GroupSizeUi
