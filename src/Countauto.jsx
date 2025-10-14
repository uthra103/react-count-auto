import React, { useState, useEffect } from 'react'
import { Button } from 'react-bootstrap'

function Countauto() {

  const [counter, setCounter] = useState(0)


  useEffect(() => {
    const timer = setInterval(() => {
      setCounter(prev => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [])


  function reset() {
    setCounter(0)
  }

  return (
    <div className="container border" >
      <div className="text-center">
        <h1 className='text-danger' >Autometic Counter</h1>
        <h1 className='fw-bolder'>{counter}</h1>
      </div>
      <div className="text-center p-4">

        <Button variant="warning" className='m-2' onClick={reset}>Reset</Button>
      </div>
    </div>
  )
}

export default Countauto
