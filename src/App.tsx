import { MotionConfig } from 'motion/react'
import Profiles from '@/src/sections/Profiles/Profiles'
import Newsletter from '@/src/sections/Newsletter/Newsletter'
import Places from '@/src/sections/Places/Places'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Profiles />
      <Newsletter />
      <Places />
    </MotionConfig>
  )
}
