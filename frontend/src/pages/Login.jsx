import {
  Container,
  Heading,
  Text,
  VStack,
  Box,
  Input,
  Button,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div>
      <Container
        maxW="sm"
        h="100vh"
        backgroundColor={"#f7f8f9"}
        p={2}
        display="flex"
        flexDirection="column"
      >
        <VStack align="start" spacing={4} pl={4}>
          <Heading size={"md"} fontWeight="bold" color="gray.800" mt={2}>
            SignIn to your
            <br />
            PopX account
          </Heading>
          <Text color="gray.500" fontSize="md" lineHeight="tall">
            Lorem ipsum dolor sit amet
            <br />
            consectetur adipisicing elit.
          </Text>
          <Box
            as="fieldset"
            border="1px solid"
            borderColor="gray.300"
            borderRadius="md"
            px="2"
            pt="1"
            pb="1"
            w={"full"}
          >
            <Box
              as="legend"
              px="2"
              color="#8a52fe"
              fontSize="sm"
              border="#8a52fe"
            >
              Email Address
            </Box>

            <Input variant="unstyled" placeholder="Enter email address" />
          </Box>
          <Box
            as="fieldset"
            border="1px solid"
            borderColor="gray.300"
            borderRadius="md"
            px="2"
            pt="1"
            pb="1"
            w={"full"}
          >
            <Box
              as="legend"
              px="2"
              color="#8a52fe"
              fontSize="sm"
              border="#8a52fe"
            >
              Password
            </Box>
            <Input variant="unstyled" placeholder="Enter Password" />
          </Box>
          <Button
            w="full"
            bg="#cbcbcb "
            color="white"
            _hover={{ bg: "#D1C2FF" }}
            py={3}
            borderRadius="lg"
          >
            <Link to={"/profile"}>Login</Link>
          </Button>
        </VStack>
      </Container>
    </div>
  );
}

export default Login;
