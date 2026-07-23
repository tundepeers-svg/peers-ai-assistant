import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface GenericEmailProps {
  title: string;
  message: string;
}

export default function GenericEmail({
  title,
  message,
}: GenericEmailProps) {
  return (
    <Html>
      <Head />

      <Preview>{title}</Preview>

      <Body
        style={{
          backgroundColor: "#f6f9fc",
          fontFamily:
            "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            margin: "40px auto",
            padding: "40px",
            borderRadius: "12px",
            maxWidth: "600px",
          }}
        >
          <Heading>{title}</Heading>

          <Hr />

          <Section>
            <Text>{message}</Text>
          </Section>

          <Hr />

          <Text
            style={{
              color: "#666",
              fontSize: "12px",
            }}
          >
            Sent by Peers AI Executive Assistant
          </Text>
        </Container>
      </Body>
    </Html>
  );
}