import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Chart, registerables } from 'chart.js'
import { HeartBPM, RespiratoryRate, Temperature } from '../assets'

Chart.register(...registerables)

const rangeOptions = [
    { value: '6m', label: 'Last 6 months' },
    { value: '12m', label: 'Last 12 months' },
    { value: 'all', label: 'All history' }
]

const monthOrder = {
    January: 1,
    February: 2,
    March: 3,
    April: 4,
    May: 5,
    June: 6,
    July: 7,
    August: 8,
    September: 9,
    October: 10,
    November: 11,
    December: 12
}

const sortHistory = (history) => {
    return [...history].sort((a, b) => {
        const aValue = a.year * 100 + (monthOrder[a.month] ?? 0)
        const bValue = b.year * 100 + (monthOrder[b.month] ?? 0)
        return aValue - bValue
    })
}

const DiagnosisHistory = ({ patient }) => {
    const [range, setRange] = useState('6m')
    const canvasRef = useRef(null)
    const chartRef = useRef(null)

    const history = useMemo(() => patient?.diagnosis_history ?? [], [patient])
    const sortedHistory = useMemo(() => sortHistory(history), [history])
    const selectedHistory = useMemo(() => {
        if (range === '6m') return sortedHistory.slice(-6)
        if (range === '12m') return sortedHistory.slice(-12)
        return sortedHistory
    }, [range, sortedHistory])

    const labels = selectedHistory.map((entry) => `${entry.month} ${entry.year}`)
    const systolicData = selectedHistory.map((entry) => entry.blood_pressure?.systolic?.value ?? 0)
    const diastolicData = selectedHistory.map((entry) => entry.blood_pressure?.diastolic?.value ?? 0)

    const latestEntry = selectedHistory[selectedHistory.length - 1] ?? {}
    const latestSystolic = latestEntry.blood_pressure?.systolic
    const latestDiastolic = latestEntry.blood_pressure?.diastolic
    const latestHeartRate = latestEntry.heart_rate?.value ?? 0
    const latestHeartRateLevel = latestEntry.heart_rate?.levels ?? 'Normal'
    const latestRespiratoryRate = latestEntry.respiratory_rate?.value ?? 0
    const latestRespiratoryLevel = latestEntry.respiratory_rate?.levels ?? 'Normal'
    const latestTemperature = latestEntry.temperature?.value ?? 0
    const latestTemperatureLevel = latestEntry.temperature?.levels ?? 'Normal'

    useEffect(() => {
        if (!canvasRef.current) return

        chartRef.current?.destroy()

        const context = canvasRef.current.getContext('2d')
        chartRef.current = new Chart(context, {
            type: 'line',
            data: {
                labels,
                datasets: [
                    {
                        data: systolicData,
                        borderColor: '#E66FD2',
                        borderWidth: 3,
                        tension: 0.35,
                        pointRadius: 4,
                        pointBackgroundColor: '#C084FC',
                    },
                    {
                        data: diastolicData,
                        borderColor: '#8C6FE6',
                        backgroundColor: 'rgba(129,140,248,0.16)',
                        borderWidth: 3,
                        tension: 0.35,
                        pointRadius: 4,
                        pointBackgroundColor: '#818CF8',
                    }
                ]
            },
            options: {
                maintainAspectRatio: false,

                scales: {
                    x: {
                        ticks: {
                            color: '#64748B'
                        },
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        min: 60,
                        max: 180,
                        ticks: {
                            color: '#64748B',
                            stepSize: 20
                        },
                        grid: {
                            color: 'rgba(148,163,184,0.18)'
                        }
                    }
                }
            }
        })

        return () => chartRef.current?.destroy()
    }, [labels, systolicData, diastolicData])

    if (!patient) {
        return null
    }

    return (
        <div className='rounded-[20px] max-w-[766px] bg-[#fff] p-[28px] shadow-sm'>
            <div className='flex flex-col gap-[24px]'>
                <div className='flex flex-col gap-[10px]'>
                    <h2 className='text-[#0F172A] text-[20px] font-extrabold'>Diagnosis History</h2>
                </div>

                <div className='flex justify-between rounded-[24px] bg-[#F8F5FF] p-[24px] shadow-sm'>
                    <div>
                        <div className='flex items-center justify-between gap-[16px] pb-[18px] border-b border-[#E2E8F0]'>
                            <p className='text-[#334155] text-[16px] font-semibold'>Blood Pressure</p>
                            <div className='flex items-center gap-[10px]'>
                                <select
                                    value={range}
                                    onChange={(event) => setRange(event.target.value)}
                                    className='rounded-[12px] border border-[#E2E8F0] bg-white px-[12px] py-[8px] text-[13px] text-[#334155]'
                                >
                                    {rangeOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className='h-[320px] w-[417px]'>
                            <canvas ref={canvasRef} />
                        </div>
                    </div>

                    <div className=''>
                        <div className=' p-[18px] border-b-1'>
                            <div className='flex items-center gap-[10px]'>
                                <span className='h-[10px] w-[10px] rounded-full bg-[#E66FD2]' />
                                <p className='text-[#334155] text-[14px] font-semibold'>Systolic</p>
                            </div>
                            <p className='mt-[14px] text-[32px] font-bold text-[#0F172A]'>{latestSystolic?.value ?? '--'}</p>
                            <p className='text-[14px] text-[#475569]'>{latestSystolic?.levels ?? 'No data'}</p>
                        </div>
                        <div className='p-[18px]'>
                            <div className='flex items-center gap-[10px]'>
                                <span className='h-[10px] w-[10px] rounded-full bg-[#8C6FE6]' />
                                <p className='text-[#334155] text-[14px] font-semibold'>Diastolic</p>
                            </div>
                            <p className='mt-[14px] text-[32px] font-bold text-[#0F172A]'>{latestDiastolic?.value ?? '--'}</p>
                            <p className='text-[14px] text-[#475569]'>{latestDiastolic?.levels ?? 'No data'}</p>
                        </div>
                    </div>
                </div>

                <div className='grid grid-cols-3 gap-[20px]'>
                    <div className='rounded-[10px] bg-[#E0F3FA] p-[24px] text-left'>
                        <img src={RespiratoryRate} className='w-[96px] h-[96px] mb-2' />
                        <p className='text-[#0F172A] text-[16px] font-semibold'>Respiratory Rate</p>
                        <p className='mt-[8px] text-[24px] font-bold text-[#0F172A]'>{latestRespiratoryRate} bpm</p>
                        <p className='text-[13px] text-[#475569]'>{latestRespiratoryLevel}</p>
                    </div>

                    <div className='rounded-[12px] bg-[#FFE6E9] p-[24px] text-left'>
                        <img src={Temperature} className='h-[96px] w-[96px] mb-2' />
                        <p className='text-[#0F172A] text-[16px] font-semibold'>Temperature</p>
                        <p className='mt-[8px] text-[24px] font-bold text-[#0F172A]'>{latestTemperature}°F</p>
                        <p className='text-[13px] text-[#475569]'>{latestTemperatureLevel}</p>
                    </div>

                    <div className='rounded-[12px] bg-[#FFE6F1] p-[24px] text-left'>
                        <img src={HeartBPM} className='h-[96] w-[96] mb-2' />
                        <p className='text-[#0F172A] text-[16px] font-semibold'>Heart Rate</p>
                        <p className='mt-[8px] text-[24px] font-bold text-[#0F172A]'>{latestHeartRate} bpm</p>
                        <p className='text-[13px] text-[#475569]'>{latestHeartRateLevel}</p>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default DiagnosisHistory