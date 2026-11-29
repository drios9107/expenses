'use client'

import { useReportWebVitals } from 'next/web-vitals'

const reportar = (metric) => {
  console.log(`[${metric.name}] valor: ${metric.value}`)
  // Aquí puedes enviar a Google Analytics o a tu propio endpoint
}

export function WebVitals() {
  useReportWebVitals(reportar)
  return null
}