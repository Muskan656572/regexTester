import React from 'react'
import ExampleCard from './ExampleCard'
import {Mail, Phone, Link, CalendarDays, Hash, CaseSensitive, CreditCard, Globe, Quote} from 'lucide-react'
import './ExamplesMain.css'
const examples = [
    {
        type: 'Validation',
        name: 'Email Validation',
        description: 'Find email addresses in text.',
        pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
        icon: Mail
    },
    {
        type: 'Numbers',
        name: 'Phone Number',
        description: 'Find 10 digit phone numbers.',
        pattern: '\\b[0-9]{10}\\b',
        icon: Phone
    },
    {
        type: 'Validation',
        name: 'URL Detection',
        description: 'Find website URLs.',
        pattern: 'https?://\\S+',
        icon: Link
    },
    {
        type: 'Text',
        name: 'Date Format',
        description: 'Find dates in DD-MM-YYYY format.',
        pattern: '\\b\\d{2}-\\d{2}-\\d{4}\\b',
        icon: CalendarDays
    },
    {
        type: 'Numbers',
        name: 'Find Numbers',
        description: 'Find all numbers in text.',
        pattern: '\\d+',
        icon: Hash
    },
    {
        type: 'Text',
        name: 'Extract Words',
        description: 'Find individual words in text.',
        pattern: '\\b\\w+\\b',
        icon: CaseSensitive
    },
    {
        type: 'Validation',
        name: 'Credit Card',
        description: 'Find credit card numbers.',
        pattern: '\\b(?:\\d{4}[- ]?){3}\\d{4}\\b',
        icon: CreditCard
    },
    {
        type: 'Validation',
        name: 'IP Address',
        description: 'Find IP addresses.',
        pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b',
        icon: Globe
    },
    {
        type: 'Text',
        name: 'Quoted Text',
        description: 'Find text within quotes.',
        pattern: '"[^"]*"',
        icon: Quote
    }
]
function ExamplesMain() {
  return (
    <section className="examples-main">
        {examples.map((example, index) => (
            <ExampleCard key={index} example={example} />
        ))}
    </section>
  )
}

export default ExamplesMain
