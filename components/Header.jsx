import AccountStatus from './AccountStatus'
import { Button } from './ui/button'
import { UserButton, SignInButton, SignUpButton } from '@clerk/nextjs'
import Link from 'next/link'
import Image from 'next/image'
import { checkUser } from '@/lib/checkUser'
import { Users, CalendarDays } from 'lucide-react'
import CreditButton from './CreditButton'
import RoleRedirect from './RoleRedirect'



const Header = async () => {

  const user = await checkUser();

  return (
    <nav className='fixed top-0 inset-x-0 z-50 flex items-center
    justify-between px-10  border-b border-white/7 backdrop-blur-xl '>

        {/* Logo */}
        
          <Link href={"/"}>
  <Image 
    src="/logo1.png"
    loading="eager"
    alt="prepflow"
    width={0}
    height={0}
    sizes="100vw"
    className="h-20 w-auto"
  />
</Link>



        
      
{/* redirection logic */}

{user && <RoleRedirect role={user.role}/>}


        {/* Sign-in */}
        <div className='flex items-center gap-3'>

            {/* Signed-out state: show sign-in / sign-up buttons */}
            <AccountStatus lookupFailed={user === undefined}>
            {user === null && (
              <>
                <SignInButton mode='modal'>
                  <Button variant='ghost'>Sign In</Button>
                </SignInButton>
                <SignUpButton>
                  <Button variant='purple'>Get started → </Button>
                </SignUpButton>
              </>
            )}

            {/* Signed-in state: show nav links, credits, and user button */}
            {user && (
              <>
                   {/* links */}

                      {user.role === "INTERVIEWER" && (
                       <Button variant="ghost" asChild>
                         <Link href="/dashboard">Dashboard</Link>
                        </Button>
                  )}

                  {user.role === "INTERVIEWEE" && (
            <>
              <Button variant="ghost" asChild>
                <Link href="/explore">
                  <Users size={16} />
                  <span className="hidden md:inline">Explore</span>
                </Link>
              </Button>
              <Button variant="default" asChild>
                <Link href="/appointments">
                  <CalendarDays size={16} />
                  <span className="hidden md:inline">My Appointments</span>
                </Link>
              </Button>
            </>
          )}

                   {/* credits */}

                    <CreditButton
            role={user.role === "INTERVIEWER" ? "INTERVIEWER" : "INTERVIEWEE"}
            credits={
              (user.role === "INTERVIEWER"
                ? user.creditBalance
                : user.credits) ?? 0
            }
          />
              <UserButton />
              </>
            )}
            </AccountStatus>

        </div>
    </nav>
  )
}

export default Header