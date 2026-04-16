import React from 'react'
import { Download } from '../assets'

const LabResults = ({ patient }) => {
  if (!patient) {
    return null
  }

  const defaultLabs = ['Blood Tests', 'CT Scans', 'Radiology Reports', 'X-Rays', 'Urine Test']
  const results = Array.isArray(patient.lab_results) && patient.lab_results.length > 0
    ? patient.lab_results
    : defaultLabs

  return (
    <div className='rounded-[20px] bg-white p-[24px] shadow-sm w-full'>
      <div className='mb-[20px]'>
        <h2 className='text-[20px] font-extrabold text-[#0F172A]'>Lab Results</h2>
      </div>

      <div className='max-h-[256px] overflow-y-auto pr-[6px]'>
        <div className='space-y-[10px]'>
          {results.map((item, index) => {
            const label = typeof item === 'string' ? item : item.name || item.label || 'Untitled Test'

            return (
              <div key={index} className='flex items-center justify-between rounded-[16px] hover:bg-[#F8FAFC] px-[16px] py-[14px]'>
                <span className='text-[14px] font-medium text-[#0F172A]'>{label}</span>
                <img src={Download} alt='download' className='w-[18px] h-[18px]' />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default LabResults
