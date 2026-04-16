import React, { useState, useMemo } from 'react'
import { MoreHoriz, Search } from '../assets'

const Patients = ({ data, selectedPatient, onSelectPatient }) => {
    const [searchQuery, setSearchQuery] = useState('')

    const filteredPatients = useMemo(() => {
        return data.filter((patient) =>
            patient.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
    }, [data, searchQuery])

    return (
        <div className='bg-[#FFFFFF] rounded-[16px] w-[367px] max-h-[1054px]'>
            <div className='flex justify-between items-center p-[20px]'>
                <h1 className='text-[#072635] text-[20px] font-extrabold h-[33px]'>Patients</h1>
                <div className='relative'>
                    <img src={Search} className='w-[18px] h-[18px] absolute right-[10px] top-[50%] transform -translate-y-[50%] pointer-events-none' />
                    <input
                        type='text'
                        placeholder='Search...'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className='w-[120px] pl-[8px] pr-[28px] py-[6px] border border-[#E0E0E0] rounded-[8px] text-[13px] focus:outline-none focus:border-[#3651d9]'
                    />
                </div>
            </div>
            <ul className='overflow-y-scroll max-h-[980px] mt-[20px]'>
                {filteredPatients.length > 0 ? (
                    filteredPatients.map((patient, index) => {
                        const isActive = selectedPatient?.name === patient.name
                        return (
                            <li
                                key={index}
                                onClick={() => onSelectPatient(patient)}
                                className={`flex justify-between items-center px-[20px] cursor-pointer py-[12px] transition-colors ${isActive ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'}`}
                            >
                                <div className='flex items-center gap-[12px] py-[12px]'>
                                    <img src={patient.profile_picture} className='w-[48px] h-[48px] rounded-full object-cover' />
                                    <div>
                                        <p className='text-[14px] font-semibold text-[#072635]'>{patient.name}</p>
                                        <p className='text-[12px] font-extralight text-[#707070]'>{patient.gender} {patient.age}</p>
                                    </div>
                                </div>
                                <img src={MoreHoriz} className='w-[18px] h-[4px]' />
                            </li>
                        )
                    })
                ) : (
                    <div className='text-center p-[20px] text-[#707070]'>No patients found</div>
                )}
            </ul>
        </div>
    )
}

export default Patients