import React, { useState } from 'react'
import TextInput from '../components/TextInput'
import './input-example.css'

export default function InputExample() {
  const [value, setValue] = useState('')

  return (
    <div className="input-example">
      <h1>Input Example</h1>
      <TextInput label="Your name" value={value} onChange={setValue} placeholder="Type a name" />
      <p>Current value: {value || <em>(empty)</em>}</p>
    </div>
  )
}
