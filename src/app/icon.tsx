import { ImageResponse } from 'next/og'
import { ChefHat } from 'lucide-react';

export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a2540',
          borderRadius: '8px',
        }}
      >
        <ChefHat color="#f8f9fa" size={24} strokeWidth={2} />
      </div>
    ),
    {
      ...size,
    }
  )
}
