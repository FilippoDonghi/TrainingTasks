import { Modal as ChakraModal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay } from '@chakra-ui/react'
import type { ReactNode } from 'react'

export function Modal({ open, onClose, title, children, footer }: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <ChakraModal isOpen={open} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent bg="app.surface" borderRadius="authCard" mx="4">
        <ModalHeader fontFamily="heading">{title}</ModalHeader>
        <ModalCloseButton border="0" />
        <ModalBody fontSize="sm" color="app.muted">{children}</ModalBody>
        {footer && <ModalFooter gap="2">{footer}</ModalFooter>}
      </ModalContent>
    </ChakraModal>
  )
}
