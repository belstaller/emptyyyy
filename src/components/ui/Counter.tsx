'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface CounterProps {
  initialValue?: number
  className?: string
}

export const Counter = ({ initialValue = 0, className }: CounterProps) => {
  const [count, setCount] = useState(initialValue)

  return (
    <div
      className={cn(
        'flex flex-col items-center gap-8 rounded-2xl border border-pastel-pink-200 bg-pastel-pink-50 px-12 py-10 shadow-lg',
        className,
      )}
    >
      {/* Label */}
      <p className="text-sm font-semibold uppercase tracking-widest text-pastel-pink-600">
        Counter
      </p>

      {/* Count display */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-pastel-pink-300 bg-white shadow-inner"
      >
        <span className="text-5xl font-bold tabular-nums text-pastel-pink-700">
          {count}
        </span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <Button
          variant="pastel-pink"
          size="lg"
          aria-label="Decrement counter"
          onClick={() => setCount((c) => c - 1)}
        >
          −
        </Button>

        <Button
          variant="pastel-pink"
          size="sm"
          aria-label="Reset counter"
          onClick={() => setCount(initialValue)}
          className="text-pastel-pink-500 hover:text-pastel-pink-700"
        >
          Reset
        </Button>

        <Button
          variant="pastel-pink"
          size="lg"
          aria-label="Increment counter"
          onClick={() => setCount((c) => c + 1)}
        >
          +
        </Button>
      </div>
    </div>
  )
}
