import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function QuoteGenerator(){
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)

  async function fetchQuote(){
    setLoading(true)
    try{
      const res = await axios.get('/api/quote')
      setQuote(res.data)
    }catch(e){
      setQuote({quote:'No quote available.', author:''})
    }finally{ setLoading(false) }
  }

  useEffect(()=> { fetchQuote() }, [])

  return (
    <div>
      {loading && <p>Loading quote...</p>}
      {quote && <>
        <p style={{fontStyle:'italic'}}>"{quote.quote}"</p>
        <p style={{marginTop:8}}>— {quote.author}</p>
        <div style={{textAlign:'right', marginTop:12}}><button onClick={fetchQuote}>New Quote</button></div>
      </>}
    </div>
  )
}
