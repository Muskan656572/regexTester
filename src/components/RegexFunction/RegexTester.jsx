import React from 'react'
import {useState, useEffect} from 'react'
import './RegexTester.css'
import RegexTestPanel from './RegexTestPanel'
import ResultPanel from './ResultPanel'
import {useLocation} from 'react-router-dom'
function RegexTester() {
  const EMPTY_FLAGS = [];
  const location = useLocation();
  const incomingPattern = location.state?.pattern || '';
  const incomingText = location.state?.sampleText || '';
  const incomingFlags = location.state?.flags || EMPTY_FLAGS;
  const incomingName = location.state?.name || '';
  const incomingDescription = location.state?.description || '';
  const [regexPattern, setRegexPattern] = useState('');
  const [testString, setTestString] = useState('');
  const [selectedFlags, setSelectedFlags] = useState([]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [patternName, setPatternName] = useState('');
  const [patternDescription, setPatternDescription] = useState('');
  

  useEffect(() => {
    const state = location.state || {};

    if (state.pattern) {
        setRegexPattern(state.pattern);
        setTestString(state.sampleText || '');
        setSelectedFlags(state.flags || []);
        setPatternName(state.name || '');
        setPatternDescription(state.description || '');
    }
}, [location.key]);

  const regexTest = () => {
    if ( !regexPattern.trim() ) {
      setResults([]);
      setError('Please enter a regex pattern.');
      return;
    }

    if (!testString) {
      setResults([]);
      setError('Please enter text to test.');
      return;
  }
    try {
      const flags = selectedFlags.includes('g')
        ? selectedFlags.join('')
        : [...selectedFlags, 'g'].join('');
      const regex = new RegExp(regexPattern, flags);
      const matches = [...testString.matchAll(regex)];
      
      setResults(matches);
      setError('');
    }
    catch ( err ) {
      
      setResults([]);
      setError(err.message);
    }
  }


  const savePattern = async () => {
    
    if (!patternName.trim() || !regexPattern.trim()) {
      alert('Pattern name and Regex are required!');
      return;
    }

    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/patterns`,{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: patternName,
          regex: regexPattern,
          description: patternDescription,
          testString: testString,
          flags: selectedFlags
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert('Pattern saved successfully!');
        setPatternName('');
        setPatternDescription('');
      } else {
        alert(data.message || 'Failed to save pattern');
      }

    } catch (error) {
      console.error('Save Pattern Error:', error);
      alert('Something went wrong. Please try again!');
    }
  };
  return (
    <div className = "regex-workspace">
      <RegexTestPanel 
        regexPattern={regexPattern}
        setRegexPattern={setRegexPattern}
        testString={testString}
        setTestString={setTestString}
        selectedFlags={selectedFlags}
        setSelectedFlags={setSelectedFlags}
        results={results}
        setResults={setResults}
        error={error}
        setError={setError}
        testRegex={regexTest}
        patternName={patternName}
        setPatternName={setPatternName}
        patternDescription={patternDescription}
        setPatternDescription={setPatternDescription}
        savePattern={savePattern}
      />
      <ResultPanel
        results={results}
        error={error}
      />
    </div>
  )
}

export default RegexTester
