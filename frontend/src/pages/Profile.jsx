import {
  Box,
  Container,
  Heading,
  Text,
  Avatar,
  AvatarBadge,
  VStack,
  HStack,
  Divider,
  IconButton,
} from "@chakra-ui/react";
//
function Profile() {
  return (
    <Box minH="100vh" bg="white">
      <Box px={6} py={4} borderBottom="1px" borderColor="gray.100">
        <Text fontSize="lg" fontWeight="semibold" color="gray.700">
          Account Settings
        </Text>
      </Box>

      <Container maxW="md" p={0}>
        <VStack align="start" spacing={4} p={6} bg="#F7F8F9">
          <HStack spacing={4} w="full">
            <Box position="relative">
              <Avatar
                size="xl"
                name="Marry Doe"
                src="https://bit.ly/dan-abramov"
              >
                <AvatarBadge
                  boxSize="1.2em"
                  bg="#6C38FF"
                  border="2px solid white"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  bottom="5px"
                >
                  <Box color="white" fontSize="xs">
                    📸
                  </Box>
                </AvatarBadge>
              </Avatar>
            </Box>

            <VStack align="start" spacing={0}>
              <Text fontWeight="bold" fontSize="md" color="gray.800">
                Marry Doe
              </Text>
              <Text fontSize="sm" color="gray.500">
                Marry@Gmail.Com
              </Text>
            </VStack>
          </HStack>

          <Text fontSize="sm" color="gray.600" lineHeight="tall">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam.
          </Text>
        </VStack>

        <Divider
          borderStyle="dashed"
          borderColor="gray.300"
          borderBottomWidth="2px"
        />

        <Box h="300px" bg="white" />

        <Divider
          borderStyle="dashed"
          borderColor="gray.300"
          borderBottomWidth="2px"
        />
      </Container>
    </Box>
  );
}

export default Profile;
