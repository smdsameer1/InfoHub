import React, { useState } from 'react'
import axios from 'axios'

export default function CurrencyConverter(){
  const [amount, setAmount] = useState(100)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function convert(){
    setLoading(true); setError('')
    try{
      const res = await axios.get(`/api/currency?amount=${amount}`)
      setResult(res.data)
    }catch(e){ setError('Conversion failed.') }
    finally{ setLoading(false) }
  }

  return (
    <div>
      <h3>INR → USD / EUR</h3>
      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} style={{width:120}} />
        <button onClick={convert}>Convert</button>
      </div>
      {loading && <p>Converting...</p>}
      {error && <p style={{color:'red'}}>{error}</p>}
      {result && <div style={{marginTop:12}}><p>USD: {result.usd}</p><p>EUR: {result.eur}</p></div>}
    </div>
  )
}
