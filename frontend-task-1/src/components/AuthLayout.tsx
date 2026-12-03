import { Box, Flex } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
import { Card } from './Card'
import ThemeToggle from './ThemeToggle'

function AuthLayout() {
  return (
    <Flex
      as="main"
      position="relative"
      minH="100dvh"
      boxSizing="border-box"
      align="center"
      justify="center"
      bg="app.canvas"
      px="pageGutter"
      py={{ base: '16', lg: 'pageGutter' }}
    >
      <Box position="absolute" top="4" right="pageGutter">
        <ThemeToggle />
      </Box>
      <Card
        w="full"
        maxW="authCard"
        boxSizing="border-box"
        boxShadow="authCard"
        p={{ base: '5', sm: '8' }}
      >
        <Outlet />
      </Card>
    </Flex>
  )
}

export default AuthLayout
