import React, { useState } from 'react'
import { Textarea } from './textarea'
import { Input } from './input'
import { Button } from './button'

const MessageForm = () => {

  const [message, setMessage] = useState<string>("");
  const [delay, setDelay] = useState<number>(3);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [timerId, setTimerId] = useState<NodeJS.Timeout | null>(null);
  const [sendMessage, setsendMessage] = useState<string>("");

  const handleSend = () => {
    setIsSending(true)

    const id = setTimeout(() => {
      setsendMessage(message);
      setMessage("");
      setIsSending(false);
    }, delay * 1000);
    setTimerId(id)
  }

  const handleCancel = () => {
    if(timerId) clearTimeout(timerId);
    setIsSending(false);
  }
    
    
    
    return (
    <div className='bg-red-300 max-w-md mx-auto mt-20 p-6 rounded-lg shadow-sm space-y-4'>
      <h2 className='text-2xl font-bold text-gray-800'>Message Delay Button</h2>

      <Textarea 
      className='bg-white'
      placeholder='type your message...'
      value={message}
      onChange={(e) => setMessage(e.target.value)}
      />

      <Input 
      className='bg-white'
      type='number'
      placeholder='delay in seconds...'
      value={delay}
      onChange={(e) => setDelay(Number(e.target.value))}
      disabled={isSending}
      />

      {!isSending ? (
        <Button className='w-full' onClick={handleSend}>
          Send with Delay...
        </Button>
      ) : (
        <Button className='w-full' variant="destructive" onClick={handleCancel}>
          Cancel Sending...
        </Button>
      )}

      {sendMessage && (
        <div className='bg-green-100 border rounded p-3 text-green-900'>
          <p>Message Sent :</p>
          <p>{sendMessage}</p>
        </div>
      )}


    </div>
  )
}

export default MessageForm
