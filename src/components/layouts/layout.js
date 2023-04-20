// import { ReactNotifications } from 'react-notifications-component'
// import 'react-notifications-component/dist/theme.css'
import './layout.scss'

import { LogoImg } from '../img.config'
import { waveImg } from '../img.config'
import { joinUsImg } from '../img.config'

export const Layout = ({ children }) => {
  return (
    <div className="relative w-screen min-h-[100vh] flex flex-col gap-30 mm:gap-50 overflow-hidden">
      {children}

      <FooterComponent />

      <div className='absolute -top-[5vw] md:-top-[8vw] -left-[10vw] md:-left-[5vw] w-[40vw] rotate-[175deg]'>
        <img alt=''
          src={waveImg}
          className='w-full blur-xl md:blur-2xl z-0'
        />
      </div>

      <a target='_blank'
        href='https://discord.gg/cbetworld'
        className='fixed right-[5vw] bottom-[5vw] xl:right-50 xl:bottom-50 z-20'
      >
        <img
          alt='join-us'
          src={joinUsImg}
          className='max-w-[20vw] bottom-[5vw]'
        />
      </a>
    </div>
  )
}

const HeaderComponent = () => {
  return (
    <div className='h-80 sm:h-100 lg:h-120 xl:h-150 flex flex-row gap-10 justify-center items-center'>
      <img
        src={LogoImg}
        alt='logo-image'
        className='max-h-60 h-[60%]'
      />

      <span className='text-25 sm:text-30 lg:text-35 xl:text-40 font-bold'>
        CBETWORLD
      </span>
    </div>
  )
}

const FooterComponent = () => {
  return (
    <div className='h-60 mm:h-70 xl:h-100 w-full flex flex-row items-center justify-center border-t border-[#48485d]'>
      <span className='text-15 mm:text-18 xl:text-20 opacity-50'>
        2023@CBETworld.com
      </span>
    </div>
  )
}