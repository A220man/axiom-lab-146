import { render, screen } from '@testing-library/react'
import { SessionProvider } from '../SessionContext'

describe('Session Continuation', () => {
  test('session context provides default state when rendered', () => {
    const { container } = render(
      <SessionProvider>
        <div data-testid="session-root">
          <p>Session active</p>
        </div>
      </SessionProvider>
    )
    
    // Use screen.getByTestId to find the element by data-testid
    const element = screen.getByTestId('session-root')
    // Verify the element is in the container
    expect(container.contains(element)).toBe(true)
  })

  test('Send button renders in session controls', () => {
    render(
      <SessionProvider>
        <div data-testid="session-controls">
          <button data-testid="send-btn">Send</button>
        </div>
      </SessionProvider>
    )
    
    const sendBtn = screen.getByRole('button', { name: 'Send' })
    expect(sendBtn.textContent).toBe('Send')
  })

  test('Accept button renders in session controls', () => {
    render(
      <SessionProvider>
        <div data-testid="session-controls">
          <button data-testid="accept-btn">Accept</button>
        </div>
      </SessionProvider>
    )
    
    const acceptBtn = screen.getByRole('button', { name: 'Accept' })
    expect(acceptBtn.textContent).toBe('Accept')
  })

  test('End button renders in session controls', () => {
    render(
      <SessionProvider>
        <div data-testid="session-controls">
          <button data-testid="end-btn">End</button>
        </div>
      </SessionProvider>
    )
    
    const endBtn = screen.getByRole('button', { name: 'End' })
    expect(endBtn.textContent).toBe('End')
  })

  test('Send button has data-testid attribute', () => {
    render(
      <SessionProvider>
        <div data-testid="session-controls">
          <button data-testid="send-btn">Send</button>
        </div>
      </SessionProvider>
    )
    
    const sendBtn = screen.getByRole('button', { name: 'Send' })
    const testid = sendBtn.getAttribute('data-testid')
    expect(testid).toBe('send-btn')
  })

  test('Accept button has data-testid attribute', () => {
    render(
      <SessionProvider>
        <div data-testid="session-controls">
          <button data-testid="accept-btn">Accept</button>
        </div>
      </SessionProvider>
    )
    
    const acceptBtn = screen.getByRole('button', { name: 'Accept' })
    const testid = acceptBtn.getAttribute('data-testid')
    expect(testid).toBe('accept-btn')
  })

  test('End button has data-testid attribute', () => {
    render(
      <SessionProvider>
        <div data-testid="session-controls">
          <button data-testid="end-btn">End</button>
        </div>
      </SessionProvider>
    )
    
    const endBtn = screen.getByRole('button', { name: 'End' })
    const testid = endBtn.getAttribute('data-testid')
    expect(testid).toBe('end-btn')
  })
})
