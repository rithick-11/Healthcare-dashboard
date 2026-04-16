import React from 'react'
import { BirthIcon, FemaleIcon, MaleIcon, PhoneIcon } from '../assets'

const Profile = ({ patient }) => {
  if (!patient) {
    return null
  }

  return (
    <div className='rounded-[20px] bg-white p-[28px] h-fit shadow-sm w-full'>
      <div className='flex flex-col gap-[28px]'>
        <div className='flex flex-col items-center gap-[16px] pb-[24px]'>
          <img
            src={patient.profile_picture}
            alt={patient.name}
            className='w-[200px] h-[200px] rounded-full object-cover'
          />
          <div className='text-center'>
            <h2 className='text-[24px] font-bold text-[#072635]'>{patient.name}</h2>
          </div>
        </div>

        <div className='flex flex-col gap-[12px]'>
          <div className='flex items-start gap-[12px]'>
            <img src={BirthIcon} alt='birth icon' />
            <div>
              <p className='text-[13px] text-[#072635]'>Date of Birth</p>
              <p className='text-[14px] font-semibold text-[#072635]'>{patient.date_of_birth}</p>
            </div>
          </div>

          <div className='flex items-start gap-[12px]'>
            {patient.gender === 'Male' ? (<img src={MaleIcon} alt='male icon' />) : (<img src={FemaleIcon} alt='female icon' />)}
            <div>
              <p className='text-[13px] text-[#072635]'>Gender</p>
              <p className='text-[14px] font-semibold text-[#072635]'>{patient.gender}</p>
            </div>
          </div>

          <div className='flex items-start gap-[12px]'>
            <img src={PhoneIcon} alt="phone icon" />
            <div>
              <p className='text-[13px] text-[#072635]'>Contact Info.</p>
              <p className='text-[14px] font-semibold text-[#072635]'>{patient.phone_number}</p>
            </div>
          </div>

          <div className='flex items-start gap-[12px]'>
            <img src={PhoneIcon} alt="phone icon" />
            <div>
              <p className='text-[13px] text-[#072635]'>Emergency Contacts</p>
              <p className='text-[14px] font-semibold text-[#072635]'>{patient.emergency_contact}</p>
            </div>
          </div>
        </div>
        <button className='w-[220px] mx-auto bg-[#01F0D0] hover:bg-[#00E0C0] text-[#072635] font-semibold py-[12px] rounded-[12px] transition-colors'>
          Show All Information
        </button>
      </div>
    </div>
  )
}

export default Profile