import clsx from 'clsx'
import { type ComponentPropsWithoutRef, useMemo } from 'react'
import { OutlineBell } from '@/assets'
import { ActionMenu, type ActionMenuItem, type ActionMenuLinkTag } from '@/components/ActionMenu'
import { Button } from '@/components/Button'
import { Typography } from '@/components/Typography'
import s from './Header.module.scss'

export type HeaderProps = {
  brandName?: string
  isAuthenticated?: boolean
  logoHref?: string
  logInLabel?: string
  mobileAuthenticatedMenuItems?: ActionMenuItem[]
  mobileMenuLabel?: string
  notificationCount?: number
  notificationLabel?: string
  onLogInClick?: () => void
  onNotificationClick?: () => void
  onSignUpClick?: () => void
  signUpLabel?: string
  showNotifications?: boolean
  showSignUpButton?: boolean
  linkTag?: ActionMenuLinkTag
} & Omit<ComponentPropsWithoutRef<'header'>, 'children'>

export const Header = ({
  brandName = 'Lumos',
  className,
  isAuthenticated = false,
  logoHref = '/',
  logInLabel = 'Log in',
  mobileAuthenticatedMenuItems,
  mobileMenuLabel = 'Open menu',
  notificationCount = 0,
  notificationLabel = 'Notifications',
  onLogInClick,
  onNotificationClick,
  onSignUpClick,
  signUpLabel = 'Sign up',
  showNotifications = true,
  showSignUpButton = true,
  linkTag: LinkTag = 'a',
  ...props
}: HeaderProps) => {
  const notificationAccessibleLabel =
    notificationCount > 0 ? `${notificationLabel}, ${notificationCount} unread` : notificationLabel

  const mobileMenuItems = useMemo<ActionMenuItem[]>(() => {
    if (isAuthenticated) {
      return mobileAuthenticatedMenuItems ?? []
    }
    return [
      { id: 'log-in', label: logInLabel, onSelect: onLogInClick },
      { id: 'sign-up', label: signUpLabel, onSelect: onSignUpClick },
    ]
  }, [
    isAuthenticated,
    mobileAuthenticatedMenuItems,
    logInLabel,
    signUpLabel,
    onLogInClick,
    onSignUpClick,
  ])

  return (
    <header className={clsx(s.header, className)} {...props}>
      <div className={s.container}>
        <Typography variant={'large'} className={s.logo}>
          <LinkTag href={logoHref} className={s.logoLink}>
            {brandName}
          </LinkTag>
        </Typography>

        <div className={s.actions}>
          {showNotifications && isAuthenticated && (
            <Button
              type={'button'}
              variant={'text'}
              className={s.notificationButton}
              aria-label={notificationAccessibleLabel}
              onClick={onNotificationClick}
            >
              <OutlineBell size={24} msgCounter={notificationCount} />
            </Button>
          )}

          {!isAuthenticated && (
            <div className={s.authActions}>
              <Button
                type={'button'}
                variant={showSignUpButton ? 'text' : 'primary'}
                style={{ minWidth: '6.25rem' }}
                onClick={onLogInClick}
              >
                {logInLabel}
              </Button>
              {showSignUpButton && (
                <Button
                  type={'button'}
                  variant={'primary'}
                  style={{ minWidth: '6.25rem' }}
                  onClick={onSignUpClick}
                >
                  {signUpLabel}
                </Button>
              )}
            </div>
          )}

          {mobileMenuItems.length > 0 && (
            <ActionMenu
              ariaLabel={mobileMenuLabel}
              items={mobileMenuItems}
              linkTag={LinkTag}
              triggerClassName={s.mobileMenuButton}
              contentClassName={s.mobileMenu}
            />
          )}
        </div>
      </div>
    </header>
  )
}
