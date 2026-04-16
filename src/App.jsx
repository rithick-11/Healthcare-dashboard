import React from 'react'
import { DiagnosisHistory, Navbar, Patients, Profile, DiagnosticList } from './components'
import LabResults from './components/LabResults'

const apiStatus = {
  loading: "loading",
  fail: "fail",
  success: "success",
  initial: "initial"
}

const App = () => {
  const [status, setStatus] = React.useState(apiStatus.initial)
  const [patients, setPatients] = React.useState([])
  const [selectedPatient, setSelectedPatient] = React.useState(null)

  const fetchPatients = async () => {
    setStatus(apiStatus.loading)
    const username = 'coalition'
    const password = 'skills-test'
    const auth = btoa(`${username}:${password}`)
    try {
      const response = await fetch('https://fedskillstest.coalitiontechnologies.workers.dev', {
        headers: {
          Authorization: `Basic ${auth}`
        }
      })
      const data = await response.json()
      console.log('Fetched patients:', data)
      setPatients(data)
      setStatus(apiStatus.success)
    } catch (error) {
      console.error('Error fetching patients:', error)
      setStatus(apiStatus.fail)
    }
  }

  React.useEffect(() => {
    fetchPatients()
  }, [])

  return (
    <main className='bg-[#F6F7F8] min-h-screen p-[18px]'>
      <Navbar />
      <div className='w-[1564px] flex gap-[30px] max-w-[1564px] mx-auto mt-[18px]'>
        <Patients
          data={patients}
          selectedPatient={selectedPatient}
          onSelectPatient={setSelectedPatient}
        />

        <div className='flex-1 space-y-[30px]'>
          {selectedPatient ? (
            <>
              <DiagnosisHistory patient={selectedPatient} />
              <DiagnosticList patient={selectedPatient} />
            </>
          ) : (
            <div className='rounded-[16px] bg-white p-[32px] shadow-sm'>
              <p className='text-[#475569] text-[18px] font-medium'>Select a patient to view diagnosis history.</p>
            </div>
          )}
        </div>

        <div className='w-[367px] space-y-[30px]'>
          {selectedPatient && (
            <>
              <Profile patient={selectedPatient} />
              <LabResults patient={selectedPatient} />
            </>
          )}
        </div>
      </div>
    </main>
  )
}

export default App