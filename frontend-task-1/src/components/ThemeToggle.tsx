import { FormControl, FormLabel, Switch, useColorMode } from '@chakra-ui/react'

function ThemeToggle() {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <FormControl display="flex" alignItems="center" gap="2" w="auto">
      <FormLabel htmlFor="dark-mode" m="0" whiteSpace="nowrap">
        Dark mode
      </FormLabel>
      <Switch
        id="dark-mode"
        isChecked={colorMode === 'dark'}
        onChange={toggleColorMode}
      />
    </FormControl>
  )
}

export default ThemeToggle
