import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import type { ActionMenuItem } from '@/components/ActionMenu'
import { BookmarkOutline, LogOutOutline, SettingsOutline, TrendingUpOutline } from '@/assets'
import { Header } from '@/components/Header'

const meta = {
  title: 'Components/Header',
  component: Header,
  render: args => <Header {...args} />,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    brandName: {
      control: 'text',
    },
    isAuthenticated: {
      control: 'boolean',
    },
    notificationCount: {
      control: {
        type: 'number',
        min: 0,
      },
    },
    logoHref: {
      control: 'text',
      description: 'Optional destination opened when the brand name is clicked',
    },
    logInLabel: {
      control: 'text',
    },
    mobileAuthenticatedMenuItems: {
      control: false,
    },
    mobileMenuLabel: {
      control: 'text',
    },
    notificationLabel: {
      control: 'text',
    },
    onLogInClick: {
      action: 'log in clicked',
    },
    onNotificationClick: {
      action: 'notification clicked',
    },
    onSignUpClick: {
      action: 'sign up clicked',
    },
    signUpLabel: {
      control: 'text',
    },
    showNotifications: {
      control: 'boolean',
      description: 'Show Notifications Bell icon. Active only for authorized users.',
    },
    showSignUpButton: {
      control: 'boolean',
      description: 'Show Sign up button for unauthorized users.',
    },
  },
} satisfies Meta<typeof Header>

export default meta

type Story = StoryObj<typeof meta>

const profileMenuItems: ActionMenuItem[] = [
  {
    icon: <SettingsOutline size={24} />,
    href: '/profile/settings',
    id: 'profile-settings',
    label: 'Profile Settings',
    onSelect: fn(),
  },
  {
    icon: <TrendingUpOutline size={24} />,
    href: '/statistics',
    id: 'statistics',
    label: 'Statistics',
    onSelect: fn(),
  },
  {
    icon: <BookmarkOutline size={24} />,
    href: '/favorites',
    id: 'favorites',
    label: 'Favorites',
    onSelect: fn(),
  },
  {
    icon: <LogOutOutline size={24} />,
    id: 'log-out',
    label: 'Log Out',
    onSelect: fn(),
  },
]

export const Authorized: Story = {
  args: {
    brandName: 'Lumos',
    isAuthenticated: true,
    logoHref: '/',
    mobileAuthenticatedMenuItems: profileMenuItems,
    mobileMenuLabel: 'Open menu',
    notificationCount: 3,
    notificationLabel: 'Notifications',
  },
  parameters: {
    chromatic: {
      viewports: [360, 768],
    },
    docs: {
      description: {
        story:
          'At 768 px or below, the notification bell remains available beside the profile menu trigger.',
      },
    },
    viewport: {
      defaultViewport: 'tablet',
    },
  },
}

export const NotAuthorized: Story = {
  args: {
    brandName: 'Lumos',
    isAuthenticated: false,
    logoHref: '/',
    logInLabel: 'Log in',
    mobileMenuLabel: 'Open menu',
    notificationCount: 0,
    notificationLabel: 'Notifications',
    signUpLabel: 'Sign up',
  },
}

export const NotificationsHidden: Story = {
  args: {
    brandName: 'Lumos',
    isAuthenticated: true,
    logoHref: '/',
    mobileAuthenticatedMenuItems: profileMenuItems,
    mobileMenuLabel: 'Open menu',
    notificationCount: 3,
    notificationLabel: 'Notifications',
    showNotifications: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          '`showNotifications={false}` hides the bell icon even for an authorized user — the profile burger menu remains accessible',
      },
    },
    viewport: {
      defaultViewport: 'tablet',
    },
  },
}

export const SignUpButtonHidden: Story = {
  args: {
    brandName: 'Lumos',
    isAuthenticated: false,
    logoHref: '/',
    mobileAuthenticatedMenuItems: profileMenuItems,
    mobileMenuLabel: 'Open menu',
    notificationCount: 3,
    notificationLabel: 'Notifications',
    showNotifications: false,
    showSignUpButton: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          '`showNotifications={false}` hides the bell icon even for an authorized user — the profile burger menu remains accessible',
      },
    },
    viewport: {
      defaultViewport: 'tablet',
    },
  },
}
