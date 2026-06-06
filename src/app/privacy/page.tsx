import { Badge } from "@/components/ui/badge";
import { Footer } from "@/components/footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center px-4 py-20 overflow-hidden grid-bg">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
          <Badge
            variant="outline"
            className="mb-6 border-purple-500/40 text-purple-300 bg-purple-500/10 px-4 py-1.5 text-sm">
            Legal
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            <span className="gradient-text">Privacy Policy</span>
          </h1>
          <p className="text-muted-foreground text-sm">
            Last updated: June 1, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 py-16">
        <div className="max-w-3xl mx-auto prose prose-invert prose-purple">
          <div className="space-y-10">
            {/* Section 1 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                1. Information We Collect
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Synth is designed with privacy in mind. We collect and process
                the minimum information necessary to provide the service:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    <strong className="text-foreground">
                      Message Content:
                    </strong>{" "}
                    Messages directed at Synth (via @mention or reply) are
                    processed in real-time to generate responses. Message
                    content is not permanently stored on our servers after the
                    response is delivered.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    <strong className="text-foreground">
                      User Identifiers:
                    </strong>{" "}
                    Discord user IDs, server IDs, and channel IDs are used to
                    route messages and maintain conversation context during an
                    active session.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    <strong className="text-foreground">Usage Data:</strong>{" "}
                    Basic usage metrics (such as number of interactions,
                    features used, and response times) may be collected
                    anonymously to improve the service.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                2. How We Use Information
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The information we collect is used solely for the following
                purposes:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Processing and responding to user requests and commands.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Maintaining and improving the quality, accuracy, and
                    performance of the Bot&apos;s AI responses.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Monitoring for abuse, spam, or violations of our Terms of
                    Service.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Analyzing anonymous usage patterns to guide feature
                    development and service improvements.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                3. Data Storage & Retention
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Synth does not maintain a permanent database of user
                conversations. Message content is processed in real-time and
                discarded after the response is sent. Server and user
                identifiers may be retained for operational purposes such as
                rate limiting and abuse prevention. Generated images are
                temporary and not stored beyond the delivery window. We employ
                industry-standard security practices to protect any data that is
                temporarily processed.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                4. Third-Party Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Synth integrates with AI language models and image generation
                APIs to provide its core functionality. When you send a message
                to Synth, the message content may be transmitted to these
                third-party AI providers for processing. These providers may
                have their own privacy policies governing how they handle data.
                We encourage users to review the privacy practices of the
                underlying AI providers.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">5. Data Sharing</h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell, rent, trade, or otherwise share your personal
                data with third parties for marketing or advertising purposes.
                Information may only be shared in the following circumstances:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    With AI service providers as described in Section 4,
                    strictly for the purpose of generating responses.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    When required by law, legal process, or governmental
                    authority.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    To protect the rights, safety, or property of ComPicfy, its
                    users, or the public.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed">
                You have the right to:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    <strong className="text-foreground">
                      Stop using the Bot:
                    </strong>{" "}
                    Remove Synth from your server at any time through
                    Discord&apos;s server settings.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    <strong className="text-foreground">
                      Request Data Access:
                    </strong>{" "}
                    Contact us to request information about what data we may
                    hold related to your account or server.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    <strong className="text-foreground">
                      Request Deletion:
                    </strong>{" "}
                    Request that any retained data associated with your Discord
                    user ID or server ID be deleted.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">7. Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We take reasonable technical and organizational measures to
                protect your information during processing. However, no system
                is completely secure, and we cannot guarantee absolute security.
                We encourage users to avoid sharing sensitive personal
                information (such as passwords, financial details, or identity
                documents) in their messages to the Bot.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                8. Children&apos;s Privacy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Synth is not specifically designed for children under the age of
                13. We do not knowingly collect personal information from
                children. If you believe a child has provided personal
                information through the Bot, please contact us and we will take
                steps to remove such information.
              </p>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                9. Changes to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time. Changes
                will be reflected on this page with an updated revision date. We
                will notify users of significant changes through our Discord
                server or landing page. Continued use of the Bot after changes
                are posted constitutes acceptance of the updated policy.
              </p>
            </div>

            {/* Section 10 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">10. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For privacy-related inquiries, data requests, or concerns,
                please reach out through our{" "}
                <a href="/support" className="text-purple-400 hover:underline">
                  Support page
                </a>{" "}
                or join our{" "}
                <a
                  href="https://discord.gg/7WPGMb696N"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:underline">
                  Discord server
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
