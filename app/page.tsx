"use client"

import { useEffect, useState } from "react"

function getTimeFromMs(ms: number) {
  if (ms <= 0) return [0, 0]

  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return [minutes, seconds]
}
export default function StopWatch() {
  const [isRuning, setIsRuning] = useState(false)
  const [totALmilleseconds, setTotlaMelliseconds] = useState(25 * 60 * 1000)
  useEffect(() => {
    if (isRuning == false) { return }
    const now = performance.now()
    const interv1 = setInterval(() => {
      if (totALmilleseconds - (performance.now() - now) < 0) {
        setIsRuning(false)
        return
      }
      setTotlaMelliseconds((prev) => {
        return totALmilleseconds - (performance.now() - now)
      })
    }, 500);
    return () => { clearInterval(interv1) }

  }, [isRuning])
  console.log(totALmilleseconds)
  const times = getTimeFromMs(totALmilleseconds)


  return (
    <section className={`pt-15 flex flex-col  ppp`}>
      <h2 className={`flex justify-center text-center text-4xl font-semibold`}>Pomodoro Timer</h2>
      <div className={`text-5xl ppp  justify-center flex items-center tracking-wide py-14  gap-4`}>
        {times.map((n, idx) => {
          return (
            <div key={idx}>{n.toString().padStart(2, '0')}
              {idx == 0 ? ' : ' : null}
            </div>
          )
        })}


      </div>
      <div className={`flex justify-center py-10 ppp gap-3`}>
        <div onClick={() => { setIsRuning(true) }} className={`${isRuning ? 'opacity-20' : 'opacity-100 cursor-pointer'}  px-8 py-3 flex justify-center items-center text-5xl max-[600px]:text-3xl max-[600px]:px-3 bg-red-500 text-white rounded-2xl`}>Start</div>
        <div onClick={() => { setIsRuning(false) }} className={`${isRuning ? 'opacity-100 cursor-pointer' : 'opacity-20'}  px-8 py-3 flex justify-center items-center text-5xl max-[600px]:text-3xl max-[600px]:px-3 bg-red-500 text-white rounded-2xl`}>Stop</div>
        <div onClick={() => { setIsRuning(false); setTotlaMelliseconds(1500000) }} className={`${totALmilleseconds < 1500000 ? 'opacity-100 cursor-pointer' : 'opacity-20'}  px-8 py-3 flex justify-center items-center text-5xl max-[600px]:text-3xl max-[600px]:px-3 bg-red-500 text-white rounded-2xl`}>Reset</div>

      </div>
    </section>
  )
}