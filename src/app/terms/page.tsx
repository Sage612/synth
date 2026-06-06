import { Badge } from "@/components/ui/badge";
import { Footer } from "@/components/footer";

export default function TermsPage() {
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
            <span className="gradient-text">Terms of Service</span>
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
                1. Acceptance of Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                By inviting Synth (&quot;the Bot&quot;) to your Discord server
                or using any of its features, you agree to be bound by these
                Terms of Service (&quot;Terms&quot;). If you do not agree with
                any part of these Terms, you must not use the Bot. These Terms
                apply to all users, server administrators, and any individuals
                interacting with Synth.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                2. Description of Service
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Synth is an AI-powered Discord bot that provides chat
                assistance, web search, image generation, document creation,
                chart and diagram generation, and multilingual communication
                support. The Bot is provided as-is and its functionality may be
                modified, updated, or discontinued at any time without prior
                notice.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                3. User Responsibilities
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                When using Synth, you agree to the following responsibilities:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Use the Bot in compliance with Discord&apos;s Terms of
                    Service and Community Guidelines at all times.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Do not use the Bot to generate, distribute, or promote
                    illegal, harmful, threatening, abusive, defamatory, or
                    otherwise objectionable content.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Do not attempt to reverse engineer, decompile, exploit, or
                    otherwise interfere with the Bot&apos;s code or
                    infrastructure.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Do not spam, overload, or abuse the Bot&apos;s API endpoints
                    or features with automated requests beyond reasonable
                    personal use.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">&#8226;</span>
                  <span>
                    Ensure that server members who interact with the Bot are
                    aware of and consent to the Bot&apos;s presence and
                    functionality.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                4. Content & Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Content generated by Synth (including text, images, and
                documents) is provided for personal and non-commercial use. You
                retain ownership of your input prompts and ideas. However,
                generated content may not be unique and should not be assumed to
                be free from third-party intellectual property claims. The
                Bot&apos;s name, logo, design, and underlying technology remain
                the intellectual property of ComPicfy.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                5. Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Synth is provided on an &quot;as-is&quot; and
                &quot;as-available&quot; basis without warranties of any kind,
                either express or implied. ComPicfy does not guarantee the
                accuracy, reliability, or completeness of any content generated
                by the Bot. ComPicfy shall not be held liable for any direct,
                indirect, incidental, special, or consequential damages arising
                from the use or inability to use the Bot, including but not
                limited to loss of data, content, or server functionality.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">
                6. Service Availability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                ComPicfy does not guarantee uninterrupted or error-free
                operation of Synth. The Bot may experience downtime, latency, or
                service interruptions due to maintenance, updates, API
                limitations, or factors beyond our control. We strive to
                maintain high availability but reserve the right to modify,
                suspend, or discontinue the service at any time.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">7. Termination</h2>
              <p className="text-muted-foreground leading-relaxed">
                ComPicfy reserves the right to revoke access to Synth for any
                user or server that violates these Terms, engages in abusive
                behavior, or otherwise compromises the integrity of the service.
                Users may remove the Bot from their server at any time through
                Discord&apos;s server settings.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">8. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                ComPicfy may update these Terms of Service at any time.
                Continued use of the Bot after any changes constitutes
                acceptance of the revised Terms. We will make reasonable efforts
                to notify users of significant changes through our Discord
                server or landing page.
              </p>
            </div>

            {/* Section 9 */}
            <div>
              <h2 className="text-2xl font-bold mb-4">9. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions or concerns about these Terms of
                Service, please reach out through our{" "}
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
