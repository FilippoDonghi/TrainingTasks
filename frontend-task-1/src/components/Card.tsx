import { Box, type BoxProps } from '@chakra-ui/react'

export function Card(props: BoxProps) {
  return <Box layerStyle="card" p="6" {...props} />
}
