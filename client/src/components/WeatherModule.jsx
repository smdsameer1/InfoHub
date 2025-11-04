import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function WeatherModule(){
  const [city, setCity] = useState('London')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(()=> { fetchWeather('London') }, [])

  async function fetchWeather(c){
    setLoading(true); setError('')
    try{
      const res = await axios.get(`/api/weather?city=${encodeURIComponent(c)}`)
      setData(res.data)
    }catch(e){ setError('No weather data available.') }
    finally{ setLoading(false) }
  }

  return (
    <div>
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <input value={city} onChange={e=>setCity(e.target.value)} style={{flex:1}} />
        <button onClick={()=>fetchWeather(city)}>Go</button>
      </div>

      {loading && <p>Loading weather...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {data && (
        <div>
          <h2>Weather in {data.city}</h2>
          <p style={{fontSize:28}}>{data.temperature}°C</p>
          <p style={{textTransform:'capitalize'}}>{data.description}</p>
        </div>
      )}
    </div>
  )
}
