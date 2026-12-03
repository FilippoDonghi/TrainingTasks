import { Flex, Stack, chakra } from '@chakra-ui/react'
import { AddButton } from '../components/AppButton'
import { UserList } from '../components/UserList'
import { users } from '../data/users'

export default function Users() {
  return (
    <Stack as="main" spacing="6">
      <Flex align="center" justify="space-between" gap="4">
        <chakra.h1 textStyle="authHeading" textAlign="left" m="0">Users</chakra.h1>
        <AddButton w="159px" isDisabled _disabled={{ opacity: 1 }}>Add New User</AddButton>
      </Flex>
      <UserList label="Users" people={users} />
    </Stack>
  )
}
