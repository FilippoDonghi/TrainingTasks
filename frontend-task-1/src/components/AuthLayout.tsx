import { Box, Flex } from '@chakra-ui/react'
import { Outlet } from 'react-router-dom'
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
      <Box
        w="full"
        maxW="authCard"
        boxSizing="border-box"
        border="1px solid"
        borderColor="app.border"
        borderRadius="authCard"
        bg="app.surface"
        boxShadow="authCard"
        p={{ base: '5', sm: '8' }}
      >
        <Outlet />
      </Box>
    </Flex>
  )
}

export default AuthLayout
