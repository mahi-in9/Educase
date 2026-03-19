import {
  Container,
  Heading,
  Text,
  VStack,
  Box,
  Input,
  Button,
  TagLabel,
  FormControl,
  FormLabel,
  RadioGroup,
  Stack,
  Radio,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

function Signup() {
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
            Create your
            <br />
            PopX account
          </Heading>
          <FormControl isRequired="true" mt={2}>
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
                Full Name
              </Box>

              <Input
                variant="unstyled"
                type="name"
                placeholder="Enter full name"
              />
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
                Phone number
              </Box>

              <Input
                variant="unstyled"
                type="tel"
                placeholder="Enter phone number"
              />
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
                Email address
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
              <Input variant="unstyled" placeholder="Enter password" />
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
                Compony name
              </Box>
              <Input variant="unstyled" placeholder="Enter password" />
            </Box>

            <FormLabel fontSize="sm" fontWeight="semibold">
              Are you an Agency?
            </FormLabel>
            <RadioGroup defaultValue="yes">
              <Stack direction="row" spacing={5}>
                <Radio value="yes" colorScheme="purple">
                  Yes
                </Radio>
                <Radio value="no" colorScheme="purple">
                  No
                </Radio>
              </Stack>
            </RadioGroup>
          </FormControl>
          <Box w="full" pt={10}>
            <Button
              w="full"
              bg="#6C38FF"
              color="white"
              _hover={{ bg: "#5A2EE0" }}
              py={3}
              borderRadius="lg"
            >
              <Link to={"/profile"}>Create Account</Link>
            </Button>
          </Box>
        </VStack>
      </Container>
    </div>
  );
}

export default Signup;
