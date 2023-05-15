import Countdown from 'react-countdown';
import ScrollAnimation from 'react-animate-on-scroll'

import './dashboard.scss'
import "react-multi-carousel/lib/styles.css"

import { VectorImg } from '../img.config'
import { rocketImg } from '../img.config'
import { rocket1Img } from '../img.config'
import { furturesImg } from '../img.config'

import { hiloImg } from '../img.config'
import { mineImg } from '../img.config'
import { limboImg } from '../img.config'
import { diamondImg } from '../img.config'
import { shootoutImg } from '../img.config'

import { stakingImg } from '../img.config'
import { fairnessImg } from '../img.config'
import { partnershipImg } from '../img.config'
import { roadmapImg } from '../img.config'
import { howtoworkImg } from '../img.config'

import { waveImg } from '../img.config'
import { LogoImg } from '../img.config'

import { TwitterSvg } from '../img.config'
import { DiscordSvg } from '../img.config'
import { educateImg } from '../img.config'
import { DocsSvg } from '../img.config'

export const DashboardCom = ({ deviceType }) => {
  return (
    <div className='flex flex-col gap-80 px-10'>
      <div className='xl:min-h-[100vh] flex flex-col gap-20 sm:gap-30 mm:gap-50 xl:gap-80 mt-10 mm:mt-20'>
        <div className='h-80 sm:h-100 lg:h-120 xl:h-150 flex flex-row justify-center items-center'>
          <img
            src={LogoImg}
            alt='cbetWorld-logo'
            className='h-[70%]'
          />
        </div>

        <div className='flex-1 flex flex-col gap-50 justify-around px-10'>
          <div className='relative flex flex-col items-center'>
            <div className='w-full mm:max-w-[90%] flex flex-col 2xl:grid 2xl:grid-cols-2 gap-50 items-center'>
              <div className='flex flex-col gap-50 items-center z-20'>
                <div className='max-w-400 md:max-w-[30vw] flex flex-col justify-center items-center'>
                  <h1 className='text-50 md:text-[5vw] text-center font-bold xl:font-extrabold'>
                    Welcome to CBetWorld
                  </h1>

                  <div className='curve-1 h-30 w-full max-w-180 sx:max-w-200 sm:max-w-220 md:max-w-180 lg:max-w-220 xl:max-w-250' />
                </div>

                <div className='flex flex-row justify-center'>
                  <a target='_blank'
                    href='https://docs.cbetworld.com/'
                    className='px-20 sm:px-30 md:px-20 lg:px-30 py-10 sm:py-15 lg:py-15 bg-[#D5F70A] rounded-md cursor-pointer'
                  >
                    <span className='text-black text-18 sm:text-20 md:text-18 lg:text-20 font-normal'>
                      Explore
                    </span>
                  </a>
                </div>

                <div className='flex flex-row justify-center gap-20 items-center'>
                  <span className='text-18 sm:text-20 md:text-18 lg:text-20 font-semibold'>
                    Content
                  </span>

                  <img alt=''
                    src={VectorImg}
                    className='max-h-18 sm:max-h-20 md:max-h-18 lg:max-h-20'
                  />
                </div>
              </div>

              <div className='notice-wrapper max-w-[unset] mm:max-w-[70%] 2xl:max-w-[unset] px-20 mm:px-30 py-15 mm:py-50'>
                <div className='flex flex-col-reverse mm:grid mm:grid-cols-2 gap-20'>
                  <div className='h-full flex flex-col gap-20 mm:justify-evenly'>
                    <div className='h2 text-30 font-bold xl:font-extrabold'>
                      BetaTest Season
                    </div>

                    <Countdown
                      date={+ new Date(Date.UTC(2023, 4, 18, 23, 59, 59))}
                      renderer={TimeCounterRender}
                    />

                    <div className='text-15'>
                      <span className=''>
                        Discover a world of possibilities as you navigate through the site's innovative features and cutting-edge technology.
                      </span>

                      <span className='pl-5'>
                        Curious about CBET, this beta test version offers you a sneak peek into the future of this exciting field.
                      </span>
                    </div>

                    {/* <div className='flex flex-col'>
                      <span className='font-semibold text-15'>
                        Welcome to CBET World Beta Test!
                      </span> */}

                    {/* <div className='text-15'>
                      <span className='pl-5'>
                        Discover a world of possibilities as you navigate through the site's innovative features and cutting-edge technology. Engage in interactive discussions, share insights, and connect with like-minded individuals passionate about the world of CBET. Whether you're an industry professional, a student, or simply curious about CBET, this beta test version offers you a sneak peek into the future of this exciting field.
                      </span>

                      <span className='pl-5'>
                        We kindly request your active participation and feedback on the beta version of CBET World. Share your thoughts, suggestions, and any errors you come across by May 18, 2023, to ensure we can make necessary improvements before the official launch. Together, let's shape CBET World into a vibrant community and a reliable resource for CBET enthusiasts worldwide.
                      </span>

                      <span className='pl-5'>
                        Thank you for joining us on this exciting journey! We look forward to hearing your feedback and making CBET World the best it can be.
                      </span>
                    </div> */}

                    {/* <span className='font-semibold text-15'>
                        The CBET World Team
                      </span>
                    </div> */}

                    <div className='flex flex-row select-none'>
                      <a href='https://discord.gg/cbetworld' target='_blank'>
                        <span className='text-18 sm:text-20 md:text-18 lg:text-20 font-semibold underline underline-offset-4 cursor-pointer'>
                          Join Here
                        </span>
                      </a>
                    </div>

                    <div className='flex flex-row flex-wrap gap-20 items-center'>
                      <a href='https://discord.gg/cbetworld' target='_blank'>
                        <DiscordSvg color='#29abe2' />
                      </a>

                      <a href='https://twitter.com/cbetworld' target='_blank'>
                        <TwitterSvg color='#29abe2' />
                      </a>
                    </div>
                  </div>

                  <div className='h-full flex flex-col items-center justify-center'>
                    <img
                      src={educateImg}
                      alt='education-img'
                      className='max-w-300 w-full aspect-auto rounded-xl'
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className='rocket-group absolute w-[27vw] left-[3vw] -top-30 hidden mm:block'>
              <img
                alt='rocket'
                src={rocketImg}
                className='rocket-img1 absolute w-full left-0 z-10'
              />

              <img
                alt='rocket'
                src={rocket1Img}
                className='rocket-img2 w-full z-0'
              />

              <ul className="star">
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
              </ul>
            </div>
          </div>

          <div className='flex flex-col items-center justify-center'>
            <div className='mm:max-w-[70%] xl:max-w-[65%] flex-1 flex flex-col gap-15 mm:gap-30 items-center'>
              <h6 className='text-15 mm:text-20 xl:text-[1.5vw] text-center opacity-90'>
                The next-generation casino platform that combines the exciting world of gaming with the revolutionary power of DeFi. Our platform offers players a fun and fair gaming experience, while providing investors with high-return opportunities in the growing DeFi ecosystem.
              </h6>

              <div className='max-w-300 xl:max-w-350 w-full relative flex flex-col'>
                <div className='border border-white w-full' />
                <div className='star-section-1' />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='xl:min-h-[100vh] flex flex-col gap-50 justify-evenly items-center'>
        <ScrollAnimation
          duration={1}
          animateOnce={true}
          animateIn='zoomIn'
          className='flex flex-col gap-10 justify-center items-center mb-30'
        >
          <h2 className='text-40 md:text-60 font-semibold text-center'>
            Features
          </h2>

          <div className='curve-1 w-full max-w-200 sx:left-50' />
        </ScrollAnimation>

        <div className='mm:max-w-[80%] 2xl:max-w-[70%] flex flex-col-reverse mm:grid mm:grid-cols-2 gap-20 items-center'>
          <ScrollAnimation
            duration={1}
            animateOnce={true}
            animateIn='fadeIn'
            className='max-w-450 mm:max-w-[unset] flex flex-col gap-30 items-center mm:items-start text-20 sm:text-30 xl:text-[2.2vw]'
          >
            <h3 className='font-semibold text-[#E6E6E6]'>
              <span className='text-[1.2em] text-[#D5F70A]'>CBetWorld</span> offers a range of exciting features that set us apart from traditional online casinos.
            </h3>

            <h6 className='text-[0.7em] text-[#E6E6E6] opacity-80'>
              Our DeFi ecosystem allows investors to stake on each game and earn money directly from the game pool. We also offer a variety of exciting and profitable games, including Limbo, HiLo, Mine, Diamond, Shootout, and Sphere. With big multipliers and exciting bonuses, our games are designed to be fair and easy to play.
            </h6>
          </ScrollAnimation>

          <ScrollAnimation
            duration={1}
            animateOnce={true}
            animateIn='fadeInRight'
            className='flex flex-col items-center'
          >
            <img
              src={furturesImg}
              className='w-full'
              alt='cbetWorld-games'
            />
          </ScrollAnimation>
        </div>
      </div>

      <div className='flex flex-col gap-80 mm:gap-100 lg:gap-150 xl:gap-200'>
        <div className='relative flex flex-col gap-80 mm:gap-100 xl:gap-150 items-center mt-50'>
          <div className='relative flex flex-col gap-50 items-center mt-50'>
            <ScrollAnimation
              duration={1}
              animateOnce={true}
              animateIn='fadeInLeft'
              className='absolute left-0 md:left-80 -top-130 xl:-top-200 w-200 xl:w-250'
            >
              <img alt=''
                src={waveImg}
                className='w-full blur-xl z-0'
                style={{ transform: 'rotateY(180deg)', rotate: '-10deg' }}
              />
            </ScrollAnimation>

            <ScrollAnimation
              duration={1}
              animateOnce={true}
              animateIn='zoomIn'
              className='flex flex-col gap-10 justify-center items-center mm:mb-30 z-10'
            >
              <h2 className='text-40 md:text-60 font-semibold text-center'>
                Games
              </h2>

              <div className='curve-1 w-full max-w-200 sx:left-50' />
            </ScrollAnimation>

            <ScrollAnimation
              duration={2}
              animateOnce={true}
              animateIn='fadeInLeft'
              className='mm:max-w-[80%] 2xl:max-w-[70%] text-15 sm:text-20 mm:text-25 xl:text-[1.5vw] md:text-center z-10'
            >
              <h6 className='text-[0.8em] text-[#E6E6E6] opacity-80'>
                At CBetWorld, we offer a range of exciting games for players to enjoy. With each game offering big multipliers and exciting bonuses, there's something for everyone at CBetWorld.
              </h6>
            </ScrollAnimation>

            <div className='w-full mm:max-w-[85%] 2xl:max-w-[75%] grid grid-cols-1 sx:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-20 z-10'>
              <ScrollAnimation
                duration={2}
                animateOnce={true}
                animateIn='flipInY'
                className='flex flex-col items-center justify-center'
              >
                <img
                  src={hiloImg}
                  alt='hilo-game'
                  className='max-w-250 w-full'
                />
              </ScrollAnimation>

              <ScrollAnimation
                duration={2}
                animateOnce={true}
                animateIn='flipInY'
                className='flex flex-col items-center justify-center'
              >
                <img
                  src={mineImg}
                  alt='mine-game'
                  className='max-w-250 w-full'
                />
              </ScrollAnimation>

              <ScrollAnimation
                duration={2}
                animateOnce={true}
                animateIn='flipInY'
                className='flex flex-col items-center justify-center'
              >
                <img
                  src={limboImg}
                  alt='limbo-game'
                  className='max-w-250 w-full'
                />
              </ScrollAnimation>

              <ScrollAnimation
                duration={2}
                animateOnce={true}
                animateIn='flipInY'
                className='flex flex-col items-center justify-center'
              >
                <img
                  src={diamondImg}
                  alt='diamond-game'
                  className='max-w-250 w-full'
                />
              </ScrollAnimation>

              <ScrollAnimation
                duration={1}
                animateOnce={true}
                animateIn='flipInY'
                className='flex flex-col items-center justify-center'
              >
                <img
                  src={shootoutImg}
                  alt='shootout-game'
                  className='max-w-250 w-full'
                />
              </ScrollAnimation>
            </div>

            <div className='absolute w-[100vw] mm:w-[110vw] mm:-rotate-[5deg] -top-30 mm:-top-50 mm:-right-20 lg:right-0 h-full bg-gradient-to-b from-[#3a3cc5d7] via-[#4d184760] to-[#00000000] rounded-[60px] z-0' />
          </div>

          <div className='w-full mm:max-w-[85%] 2xl:max-w-[75%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 z-10'>
            <ScrollAnimation
              duration={1}
              animateOnce={true}
              animateIn='fadeIn'
              className='h-full max-w-450 m-auto py-30 pb-80 bg-gradient-to-b from-[#147ee9] via-[#147fe98c] to-[#73152700] rounded-3xl'
            >
              <div className='flex flex-col gap-20 items-center'>
                <img alt='staking'
                  src={stakingImg}
                  className='w-full max-w-150'
                />

                <div className='w-full flex flex-col gap-10 justify-center items-center mb-30'>
                  <h4 className='text-30 mm:text-40 font-semibold text-center'>
                    Staking
                  </h4>

                  <div className='curve-1 w-full max-w-150 sx:left-30' />
                </div>

                <h6 className='w-[90%] sm:w-[80%] text-16 md:text-18 xl:text-20 lg:text-center opacity-80'>
                  Staking is a key feature of CBetWorld that allows users to earn passive income by locking their tokens to support the ecosystem. By staking their tokens, users contribute to the security and stability of the platform, and in return, they can earn rewards in the form of trading fees and other revenue streams. This incentivizes long-term investment in the platform, while also helping to ensure its growth and success.
                </h6>
              </div>
            </ScrollAnimation>

            <ScrollAnimation
              duration={1}
              animateOnce={true}
              animateIn='fadeIn'
              className='h-full max-w-450 m-auto py-30 pb-80 bg-gradient-to-b from-[#F3CD14] via-[#f3ce1452] to-[#73152700] rounded-3xl'
            >
              <div className='flex flex-col gap-20 items-center'>
                <img alt='fairness'
                  src={fairnessImg}
                  className='w-full max-w-150'
                />

                <div className='w-full flex flex-col gap-10 justify-center items-center mb-30'>
                  <h4 className='text-30 mm:text-40 font-semibold text-center'>
                    Fairness
                  </h4>

                  <div className='curve-1 w-full max-w-150 sx:left-30' />
                </div>

                <h6 className='w-[90%] sm:w-[80%] text-16 md:text-18 xl:text-20 lg:text-center opacity-80'>
                  Fairness is one of the core values of CBetWorld. We ensure that all games are designed to be fair and transparent through the use of cutting-edge technology and rigorous testing. Players can trust that they are getting a fair chance to win, while investors can have confidence in the stability and integrity of the ecosystem.
                </h6>
              </div>
            </ScrollAnimation>

            <ScrollAnimation
              duration={1}
              animateOnce={true}
              animateIn='fadeIn'
              className='h-full max-w-450 m-auto py-30 pb-80 bg-gradient-to-b from-[#E5294D] via-[#e5294b65] to-[#73152700] rounded-3xl'
            >
              <div className='flex flex-col gap-20 items-center'>
                <img alt='partnership'
                  src={partnershipImg}
                  className='w-full max-w-150'
                />

                <div className='w-full flex flex-col gap-10 justify-center items-center mb-30'>
                  <h4 className='text-30 mm:text-40 font-semibold text-center'>
                    Partnerships
                  </h4>

                  <div className='curve-1 w-full max-w-150 sx:left-30' />
                </div>

                <h6 className='w-[90%] sm:w-[80%] text-16 md:text-18 xl:text-20 lg:text-center opacity-80'>
                  Partnerships are a key part of CBetWorld's strategy to grow and expand. We collaborate with leading companies and inh6iduals in the gaming, DeFi, and blockchain industries to bring innovative solutions and benefits to our users. Our partnerships help us to increase our reach, expand our offerings, and provide unique experiences to our users.
                </h6>
              </div>
            </ScrollAnimation>
          </div>
        </div>

        <div className='flex flex-col items-center'>
          <div className='mm:max-w-[85%] 2xl:max-w-[75%] w-full flex flex-col mm:grid mm:grid-cols-2 gap-20 mm:gap-50 xl:gap-70 2xl:gap-100 items-center'>
            <div className='flex flex-col gap-30 items-center mm:items-start z-10'>
              <ScrollAnimation
                duration={1}
                animateOnce={true}
                animateIn='zoomIn'
                className='flex flex-col gap-10 justify-center items-center mb-30'
              >
                <h2 className='text-40 md:text-60 font-semibold text-center'>
                  Roadmap
                </h2>

                <div className='curve-1 w-full max-w-200 sx:left-50' />
              </ScrollAnimation>

              <ScrollAnimation
                duration={1}
                animateOnce={true}
                animateIn='fadeIn'
                className='max-w-500 sm:max-w-600 mm:max-w-[unset] text-15 sm:text-20 mm:txt-15 lg:text-20 xl:text-25 text-[#E6E6E6]'
              >
                We have an exciting roadmap in place for the future of CBetWorld. Some of the upcoming features and improvements that users can look forward to include new games, improved staking features, and enhanced security measures. We are committed to continually improving and evolving our platform to meet the needs of our users.
              </ScrollAnimation>
            </div>

            <div className='relative flex flex-col items-center md:items-end'>
              <ScrollAnimation
                duration={1}
                animateOnce={true}
                animateIn='fadeInRight'
                className='absolute right-0 md:-right-60 -top-80 xl:-top-120 w-200 xl:w-250 z-0'
              >
                <img alt=''
                  src={waveImg}
                  className='w-full blur-xl'
                  style={{ transform: 'rotateY(180deg)', rotate: '-10deg' }}
                />
              </ScrollAnimation>

              <ScrollAnimation
                duration={1}
                animateOnce={true}
                animateIn='fadeInUp'
                className='z-10'
              >
                <a href='https://docs.cbetworld.com/roadmap/road-map' target='_blank'>
                  <img
                    src={roadmapImg}
                    alt='cbet-World-roadmap'
                    className='w-full max-w-500 sm:max-w-600 mm:max-w-[unset]'
                  />
                </a>
              </ScrollAnimation>
            </div>
          </div>
        </div>

        <div className='xl:min-h-[100vh] flex flex-col justify-evenly gap-30'>
          <ScrollAnimation
            duration={1}
            animateOnce={true}
            animateIn='zoomIn'
            className='flex flex-col gap-10 justify-center items-center mb-30 z-10'
          >
            <h2 className='text-40 md:text-60 font-semibold text-center'>
              How it works
            </h2>

            <div className='curve-1 w-full max-w-200 sx:left-50' />
          </ScrollAnimation>

          <div className='relative flex flex-col items-center'>
            <ScrollAnimation
              duration={1}
              animateOnce={true}
              animateIn='zoomIn'
              className='w-full flex flex-col items-center'
            >
              <img
                alt='how-to-work'
                src={howtoworkImg}
                className='mm:max-w-[85%] 2xl:max-w-[75%] w-full'
              />
            </ScrollAnimation>

            <ScrollAnimation
              duration={1}
              animateOnce={true}
              animateIn='fadeInLeft'
              className='absolute left-0 -top-150 xl:-top-200 w-200 xl:w-250 z-0'
            >
              <img alt=''
                src={waveImg}
                className='w-full blur-xl'
                style={{ transform: 'rotateY(180deg)', rotate: '-10deg' }}
              />
            </ScrollAnimation>
          </div>
        </div>

        <div className='relative flex flex-col gap-50 items-center  px-5 md:px-30 lg:px-80 xl:px-120'>
          <ScrollAnimation
            duration={1}
            animateOnce={true}
            animateIn='zoomIn'
            className='absolute -top-30 md:-top-50 z-0'
          >
            <img alt=''
              src={waveImg}
              className='w-200 md:w-250 h-250 md:h-300 blur-2xl'
              style={{ transform: 'rotateY(180deg)', rotate: '-60deg' }}
            />
          </ScrollAnimation>

          <ScrollAnimation
            duration={1}
            animateOnce={true}
            animateIn='zoomIn'
            className='flex flex-col gap-10 justify-center items-center mb-30 z-10'
          >
            <h2 className='text-40 md:text-60 font-semibold text-center'>
              Join the Community
            </h2>

            <div className='curve-1 w-full max-w-200 sx:left-50' />
          </ScrollAnimation>

          <ScrollAnimation
            duration={1}
            animateOnce={true}
            animateIn='fadeInLeft'
            className='mm:max-w-[80%] 2xl:max-w-[70%] flex-1 flex flex-col gap-30 items-center z-10'
          >
            <h6 className='text-15 sm:text-18 mm:text-20 xl:text-[1.5vw] text-center opacity-90'>
              We encourage all users to join the CBetWorld community and stay up-to-date with the latest news and developments. You can connect with us on social media and other forums, and participate in discussions and events to learn more about our platform and connect with other users.
            </h6>
          </ScrollAnimation>

          <ScrollAnimation
            duration={1}
            animateOnce={true}
            animateIn='fadeInRight'
            className='flex flex-row flex-wrap gap-20 items-center z-10'
          >
            <a href='https://twitter.com/cbetworld' target='_blank'>
              <TwitterSvg color='#29abe2' />
            </a>

            <a href='https://discord.gg/cbetworld' target='_blank'>
              <DiscordSvg color='#29abe2' />
            </a>

            <a href='https://docs.cbetworld.com' target='_blank'>
              <DocsSvg color='#29abe2' />
            </a>
          </ScrollAnimation>
        </div>
      </div>
    </div >
  )
}

const TimeCounterRender = ({ days, hours, minutes, seconds, completed }) => {
  let _hours = days * 24 + hours;

  return (
    <>
      {!!completed && (
        <span className='text-20'>
          Completed
        </span>
      )}

      {!completed && (
        <span className='text-20'>
          <span>{days >= 10 ? days : '0' + days}d : </span>
          <span>{hours >= 10 ? hours : '0' + hours}h : </span>
          <span>{minutes >= 10 ? minutes : '0' + minutes}m </span>
        </span>
      )}
    </>
  )
};