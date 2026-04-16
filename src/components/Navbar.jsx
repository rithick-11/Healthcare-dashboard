import React from 'react'
import { BirthIcon, ChatBubble, CreditCard, Group, Home, MoreVert, SeniorWomanDoctor, Settings, TestLogo } from '../assets'


const navList = [
  {
    src: Home,
    alt: "home",
    text: "Overview",
    active: false
  },
  {
    src: Group,
    alt: "Patients",
    text: "Patients",
    active: true
  },
  {
    src: BirthIcon,
    alt: "Schedule",
    text: "Schedule",
    active: false
  },
  {
    src: ChatBubble,
    alt: "Message",
    text: "Message",
    active: false
  },
  {
    src: CreditCard,
    alt: "transactions",
    text: "Transactions",
    active: false
  }
]

const Navbar = () => {
  return (
    <nav className='flex justify-between w-[1564px] max-w-[1564px] bg-[#FFFFFF] px-[32px] py-[12px] rounded-[70px] h-[72px] mx-auto'>
      <img src={TestLogo} className='w-[210.58px] h-[50px] relative ' />
      <ul className='flex items-center gap-2'>
        {navList.map((item, index) => (
          <li key={index} className={`flex items-center gap-[8px] px-[16px] py-[8px] rounded-[50px] ${item.active ? 'bg-[#01F0D0]' : 'bg-transparent'}`}>
            <img src={item.src} alt={item.alt} className='w-[15.51px] h-[15.51px]' />
            <span className='text-[14px] font-[550]'>{item.text}</span>
          </li>
        ))}
      </ul>
      <div className='flex items-center gap-[8px] gap-[8px items-center]'>
        <img src={SeniorWomanDoctor} className='w-[44px] h-[44px]' />
        <div className='text-[14px] border-r-1 border-gray-500/50 pr-2'>
          <p className='font-semibold'>Dr, jose Simmons</p>
          <p className='font-extralight'>General Practitioner</p>
        </div>
        <img src={Settings} className='h-[20px] w-[20px]' />
        <img src={MoreVert} className='h-[12px]' />
      </div>
    </nav>
  )
}

export default Navbar