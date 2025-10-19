'use client';
import { useChat } from '@ai-sdk/react'
import { useState } from 'react';

export default function Chat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage } = useChat();

  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      {messages.map((message, index) => (
        <div key={index} className={`whitespace-pre-wrap'}`}>
          {message.role === 'user' ? 'User: ' : 'AI: '}
          {message.parts.map((part, i) => {
            switch (part.type) {
              case 'text':
                return <div key={i}>{part.text}</div>;
            }
          })}
        </div>
      ))}

      <form 
        onSubmit={e => {
          e.preventDefault();
          sendMessage({ text: input })
          setInput('');
        }}
      >
        <input
          value={input}
          placeholder='Say something ...'
          onChange={e => setInput(e.target.value)}
          className="border p-2"
        />
        <button type="submit" className="ml-2 p-2 bg-blue-500 text-white">Send</button>
      </form>
    </div>
  );
}
