import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";

export const WelcomeTemplate = ({
  u_name = "there",
  u_email = "",
  u_phone = "",
  u_message = "",
  u_user = "user",
  submittedAt = new Date(),
}) => {
  const isAdmin = u_user === "admin";
  const safeName = String(u_name || "there").trim();
  const firstName = safeName.split(/\s+/)[0] || "there";
  const safeMessage = String(u_message || "").trim() || "No message provided.";

  let formattedDate = "";
  try {
    formattedDate = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(submittedAt instanceof Date ? submittedAt : new Date(submittedAt));
  } catch {
    formattedDate = new Date().toUTCString();
  }

  const previewText = isAdmin
    ? `New portfolio inquiry from ${safeName}`
    : `Thanks for reaching out, ${firstName} — I'll respond within 24 hours.`;

  return (
    <Html>
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={styles.body}>
        <Container style={styles.container}>
          {/* Outer Card */}
          <Section style={styles.card}>
            {/* Dark Architectural Header */}
            <Section style={styles.header}>
              <Text style={styles.eyebrow}>
                {isAdmin ? "PORTFOLIO INQUIRY · ADMIN" : "CONFIRMATION · ARYAN SHINDE"}
              </Text>
              <Heading style={styles.headerTitle}>
                {isAdmin
                  ? `New message from ${safeName}`
                  : `Thanks for reaching out, ${firstName}.`}
              </Heading>
              <Text style={styles.statusPill}>
                <span style={styles.statusDot}>●</span>{" "}
                {isAdmin
                  ? `Received ${formattedDate} IST`
                  : "Reply guaranteed within 24 hours"}
              </Text>
            </Section>

            {/* Body Content */}
            <Section style={styles.content}>
              {isAdmin ? (
                <Text style={styles.lead}>
                  You received a new project inquiry from your portfolio contact
                  studio. Review the details below and reply directly.
                </Text>
              ) : (
                <Text style={styles.lead}>
                  I&apos;ve received your inquiry and appreciate you taking the
                  time to connect. I&apos;m reviewing your note now and will
                  personally get back to you within <strong>24 hours</strong>.
                </Text>
              )}

              {/* Details Box */}
              <Section style={styles.detailsBox}>
                <Text style={styles.sectionLabel}>
                  {isAdmin ? "01 / SENDER DETAILS" : "01 / YOUR SUBMISSION"}
                </Text>

                <table
                  width="100%"
                  cellPadding="0"
                  cellSpacing="0"
                  style={styles.metaTable}
                >
                  <tbody>
                    <tr>
                      <td style={styles.metaKey}>Name</td>
                      <td style={styles.metaVal}>{safeName}</td>
                    </tr>
                    <tr>
                      <td style={styles.metaKey}>Email</td>
                      <td style={styles.metaVal}>
                        <Link href={`mailto:${u_email}`} style={styles.inlineLink}>
                          {u_email}
                        </Link>
                      </td>
                    </tr>
                    <tr>
                      <td style={styles.metaKey}>Phone</td>
                      <td style={styles.metaVal}>
                        <Link href={`tel:${u_phone}`} style={styles.inlineLink}>
                          {u_phone}
                        </Link>
                      </td>
                    </tr>
                    {isAdmin && (
                      <tr>
                        <td style={styles.metaKey}>Time</td>
                        <td style={styles.metaVal}>{formattedDate} IST</td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <Hr style={styles.innerHr} />

                <Text style={styles.sectionLabel}>02 / PROJECT BRIEF</Text>
                <Text style={styles.messageText}>{safeMessage}</Text>
              </Section>

              {/* Primary CTA */}
              <Section style={styles.ctaWrap}>
                {isAdmin ? (
                  <Button
                    href={`mailto:${u_email}?subject=${encodeURIComponent(
                      "Re: Your inquiry on aryanshinde.in"
                    )}`}
                    style={styles.button}
                  >
                    Reply to {firstName} →
                  </Button>
                ) : (
                  <Button href="https://www.aryanshinde.in" style={styles.button}>
                    Explore Portfolio →
                  </Button>
                )}
              </Section>

              {!isAdmin && (
                <Text style={styles.noteText}>
                  Need to share additional files or urgent details? Reply directly
                  or write to{" "}
                  <Link
                    href="mailto:contact@aryanshinde.in"
                    style={styles.inlineLink}
                  >
                    contact@aryanshinde.in
                  </Link>
                  .
                </Text>
              )}
            </Section>
          </Section>

          {/* Minimal Footer */}
          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              © {new Date().getFullYear()} Aryan Shinde · Full-Stack &amp; AI
              Automation ·{" "}
              <Link href="https://www.aryanshinde.in" style={styles.footerLink}>
                aryanshinde.in
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default WelcomeTemplate;

const styles = {
  body: {
    backgroundColor: "#f4f4f5",
    margin: 0,
    padding: "32px 16px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  container: {
    maxWidth: "580px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1px solid #e4e4e7",
  },
  header: {
    backgroundColor: "#111113",
    padding: "32px 32px 28px",
  },
  eyebrow: {
    margin: "0 0 10px 0",
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#a1a1aa",
  },
  headerTitle: {
    margin: "0 0 14px 0",
    fontSize: "24px",
    lineHeight: "1.25",
    fontWeight: "700",
    color: "#ffffff",
    letterSpacing: "-0.02em",
  },
  statusPill: {
    display: "inline-block",
    margin: 0,
    padding: "6px 12px",
    borderRadius: "999px",
    backgroundColor: "#1e1e22",
    border: "1px solid #2e2e34",
    color: "#e4e4e7",
    fontSize: "12px",
    fontWeight: "500",
  },
  statusDot: {
    color: "#34d399",
  },
  content: {
    padding: "28px 32px 32px",
  },
  lead: {
    margin: "0 0 22px 0",
    fontSize: "15px",
    lineHeight: "1.65",
    color: "#3f3f46",
  },
  detailsBox: {
    backgroundColor: "#fafafa",
    border: "1px solid #e4e4e7",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "24px",
  },
  sectionLabel: {
    margin: "0 0 10px 0",
    fontSize: "10px",
    fontWeight: "700",
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: "#71717a",
  },
  metaTable: {
    borderCollapse: "collapse",
    width: "100%",
  },
  metaKey: {
    width: "76px",
    padding: "5px 0",
    fontSize: "13px",
    color: "#71717a",
    verticalAlign: "top",
  },
  metaVal: {
    padding: "5px 0",
    fontSize: "13px",
    fontWeight: "600",
    color: "#18181b",
    verticalAlign: "top",
  },
  inlineLink: {
    color: "#18181b",
    textDecoration: "underline",
  },
  innerHr: {
    borderColor: "#e4e4e7",
    margin: "16px 0",
  },
  messageText: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.65",
    color: "#27272a",
    whiteSpace: "pre-wrap",
  },
  ctaWrap: {
    textAlign: "left",
    marginBottom: "8px",
  },
  button: {
    backgroundColor: "#111113",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: "600",
    padding: "13px 24px",
    borderRadius: "999px",
    textDecoration: "none",
    display: "inline-block",
  },
  noteText: {
    margin: "18px 0 0 0",
    fontSize: "12px",
    lineHeight: "1.6",
    color: "#71717a",
  },
  footer: {
    padding: "18px 8px 0",
    textAlign: "center",
  },
  footerText: {
    margin: 0,
    fontSize: "11px",
    color: "#71717a",
    lineHeight: "1.5",
  },
  footerLink: {
    color: "#3f3f46",
    textDecoration: "underline",
  },
};
