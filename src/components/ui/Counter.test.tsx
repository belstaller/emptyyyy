import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Counter } from './Counter'

describe('Counter', () => {
  it('renders with an initial count of 0', () => {
    render(<Counter />)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('increments the counter on each button click', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const incrementBtn = screen.getByRole('button', { name: /increment counter/i })

    await user.click(incrementBtn)
    expect(screen.getByText('1')).toBeInTheDocument()

    await user.click(incrementBtn)
    expect(screen.getByText('2')).toBeInTheDocument()

    await user.click(incrementBtn)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('resets the counter to 0 on app restart (remount)', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Counter />)

    const incrementBtn = screen.getByRole('button', { name: /increment counter/i })
    await user.click(incrementBtn)
    await user.click(incrementBtn)
    expect(screen.getByText('2')).toBeInTheDocument()

    // Simulate app restart: unmount then remount
    unmount()
    render(<Counter />)

    // Counter must be back to 0
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('accepts a custom initialValue prop', () => {
    render(<Counter initialValue={5} />)
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('renders a reset button', () => {
    render(<Counter />)
    expect(screen.getByRole('button', { name: /reset counter/i })).toBeInTheDocument()
  })

  it('resets the counter to 0 when the reset button is clicked', async () => {
    const user = userEvent.setup()
    render(<Counter />)

    const incrementBtn = screen.getByRole('button', { name: /increment counter/i })
    const resetBtn = screen.getByRole('button', { name: /reset counter/i })

    await user.click(incrementBtn)
    await user.click(incrementBtn)
    await user.click(incrementBtn)
    expect(screen.getByText('3')).toBeInTheDocument()

    await user.click(resetBtn)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('resets the counter to the custom initialValue when reset is clicked', async () => {
    const user = userEvent.setup()
    render(<Counter initialValue={5} />)

    const incrementBtn = screen.getByRole('button', { name: /increment counter/i })
    const resetBtn = screen.getByRole('button', { name: /reset counter/i })

    await user.click(incrementBtn)
    await user.click(incrementBtn)
    expect(screen.getByText('7')).toBeInTheDocument()

    await user.click(resetBtn)
    expect(screen.getByText('5')).toBeInTheDocument()
  })
})
