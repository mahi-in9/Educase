import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  Container,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <Container
      maxW="sm"
      h="100vh"
      p={6}
      backgroundColor={"#f7f8f9"}
      display="flex"
      flexDirection="column"
    >
      <Box flex="1" />

      <VStack align="start" spacing={4} pb={10}>
        <Heading as="h1" size="lg" fontWeight="bold" color="gray.800">
          Welcome to PopX
        </Heading>

        <Text color="gray.500" fontSize="md" lineHeight="tall">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit,
        </Text>

        <Button
          w="full"
          bg="#6C38FF"
          color="white"
          _hover={{ bg: "#5A2EE0" }}
          py={3}
          borderRadius="lg"
        >
          <Link to={"/signup"}>Create Account</Link>
        </Button>

        <Button
          w="full"
          bg="#E0D4FF"
          color="#1A1A1B"
          _hover={{ bg: "#D1C2FF" }}
          py={3}
          borderRadius="lg"
        >
          <Link to={"/login"}>Already Registered? Login</Link>
        </Button>
      </VStack>
    </Container>
  );
}

export default Landing;
