import React from 'react'

const DiagnosticList = ({ patient }) => {
  if (!patient) {
    return null
  }

  const entries = patient.diagnostic_list || []

  return (
    <div className='rounded-[20px] bg-white max-h-[349px] p-[28px] shadow-sm'>
      <div className='mb-[24px] flex items-center justify-between'>
        <h2 className='text-[20px] font-extrabold text-[#0F172A]'>Diagnostic List</h2>
      </div>

      <div className='max-h-[240px] overflow-y-auto overflow-x-auto pr-[6px]'>
        <table className='min-w-full border-separate border-spacing-y-[12px]'>
          <thead className='bg-[#F6F7F8] rounded-[24px]'>
            <tr >
              <th className='text-left text-[13px] font-semibold  text-[#072635] p-[16px] '>Problem/Diagnosis</th>
              <th className='text-left text-[13px] font-semibold  text-[#072635] p-[16px] '>Description</th>
              <th className='text-left text-[13px] font-semibold  text-[#072635] p-[16px] '>Status</th>
            </tr>
          </thead>
          <tbody>
            {entries.length > 0 ? (
              entries.map((item, index) => {
                const problem = item.problem || item.problem_name || item.diagnosis || 'Unknown'
                const description = item.description || item.details || 'No description available'
                const status = item.status || item.state || 'Unknown'

                return (
                  <tr key={index} className=' rounded-[18px] text-[#072635]'>
                    <td className='py-[18px] px-[16px] text-[14px]  font-medium align-top min-w-[180px]'>
                      {problem}
                    </td>
                    <td className='py-[18px] px-[16px] text-[14px] align-top max-w-[560px]'>
                      {description}
                    </td>
                    <td className='py-[18px] px-[16px] align-top'>
                      <span className={`inline-flex rounded-full px-[12px] py-[6px] text-[12px] font-semibold`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan='3' className='py-[24px] text-center text-[14px] text-[#64748B]'>
                  No diagnostic items available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DiagnosticList