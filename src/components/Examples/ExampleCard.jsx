import React from 'react'

import {useNavigate} from 'react-router-dom'
import {Copy, Play} from 'lucide-react'
import './ExampleCard.css'
function ExampleCard(props) {
  const navigate = useNavigate();

  async function handleCopy() {
    await navigator.clipboard.writeText(props.example.pattern);

  }
  function handleClick() {
    navigate('/regexTest', {
      state: {
        pattern: props.example.pattern
      }
    })
  }
  return (
    <div className="example-card">
      <props.example.icon size={32} className="example-icon" />
      <p className="example-type">{props.example.type}</p>
      <h3>{props.example.name}</h3>
      <p>{props.example.description}</p>

      <div className="example-rules">
        {props.example.pattern}
      </div>

      <button className="copy-button"
      onClick={handleCopy}>
        <Copy size={20} className="button-icon" />
        <span className="button-text">Copy</span>
      </button>
      <button className="try-in-tester"
      onClick = {handleClick}
        >
        <Play size={20} className="button-icon" />
        <span className="button-text">Try in Tester</span>
      </button>

    </div>
  )
}

export default ExampleCard
