import React, { useState } from 'react'
import WeatherModule from './components/WeatherModule'
import CurrencyConverter from './components/CurrencyConverter'
import QuoteGenerator from './components/QuoteGenerator'

export default function App(){
  const [tab, setTab] = useState('weather')
  return (
    <div className="container">
      <div className="header">
        <h1>🌍 InfoHub Dashboard</h1>
      </div>

      <div className="tabs" role="tablist">
        <div className={`tab ${tab==='weather'?'active':''}`} onClick={()=>setTab('weather')}>Weather</div>
        <div className={`tab ${tab==='currency'?'active':''}`} onClick={()=>setTab('currency')}>Currency</div>
        <div className={`tab ${tab==='quote'?'active':''}`} onClick={()=>setTab('quote')}>Quote</div>
      </div>

      <div className="card" style={{marginTop:8}}>
        {tab==='weather' && <WeatherModule />}
        {tab==='currency' && <CurrencyConverter />}
        {tab==='quote' && <QuoteGenerator />}
      </div>
    </div>
  )
}
