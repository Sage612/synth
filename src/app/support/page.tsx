import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Footer } from "@/components/footer";
import {
  MessageSquare,
  Mail,
  HelpCircle,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

const contactMethods = [
  {
    icon: MessageSquare,
    title: "Discord Server",
    description:
      "Join our community for real-time support. Ask questions, report bugs, and chat with other users.",
    action: "Join Discord",
    href: "https://discord.gg/7WPGMb696N",
    external: true,
  },
  {
    icon: Mail,
    title: "Email Us",
    description:
      "For account issues, data requests, or partnership inquiries, reach out via email.",
    action: "Send Email",
    href: "mailto:support@compicfy.cloud",
    external: false,
  },
  {
    icon: HelpCircle,
    title: "top.gg",
    description:
      "Leave a review, vote for Synth, or drop a comment on our top.gg listing.",
    action: "Visit top.gg",
    href: "https://top.gg/bot/1508259021180637306",
    external: true,
  },
];

const faqs = [
  {
    question: "How do I invite Synth to my server?",
    answer:
      "Click the 'Add to Server' button on our top.gg page or landing page, select your server, and grant the required permissions. No special setup needed — just @mention the bot to start chatting.",
  },
  {
    question: "Does Synth store my messages or data?",
    answer:
      "Synth processes your messages in real-time to generate responses and does not permanently store conversation data. Check our Privacy Policy for full details on how we handle information.",
  },
  {
    question: "Is Synth free to use?",
    answer:
      "Yes! Synth is currently completely free for all servers. We may introduce optional premium features in the future, but core functionality will always remain free.",
  },
  {
    question: "What languages does Synth support?",
    answer:
      "Synth supports over 50 languages including English, Spanish, French, German, Chinese, Japanese, Korean, Arabic, Portuguese, Hindi, and many more. Just type in your preferred language.",
  },
  {
    question: "How do I report a bug or issue?",
    answer:
      "Join our Discord server and post in the support channel with a description of the issue. Screenshots or error messages help us fix things faster.",
  },
  {
    question: "Can I remove Synth from my server?",
    answer:
      "Yes, you can remove Synth at any time from your server settings under the integrations section. No data is retained after removal.",
  },
];

export default function SupportPage() {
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
            Help Center
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
            <span className="gradient-text">Support</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
            Need help? Got questions? We&apos;ve got you covered. Reach out
            through any of the channels below or check the FAQ.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="px-4 py-20 bg-card/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Get in <span className="gradient-text">touch</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Choose the channel that works best for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactMethods.map((method) => (
              <Card
                key={method.title}
                className="bg-card/80 border-white/5 card-glow transition-all duration-300 hover:border-purple-500/30 group">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 mb-4 group-hover:bg-purple-500/20 transition-colors">
                    <method.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{method.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                    {method.description}
                  </p>
                  <a
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-medium text-sm">
                    {method.action}
                    {method.external ? (
                      <ExternalLink className="h-4 w-4" />
                    ) : (
                      <ArrowRight className="h-4 w-4" />
                    )}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <Badge
              variant="outline"
              className="mb-4 border-cyan-500/40 text-cyan-300 bg-cyan-500/10 px-4 py-1.5 text-sm">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently asked <span className="gradient-text">questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="bg-card/80 border-white/5 card-glow transition-all duration-300 hover:border-purple-500/30">
                <CardContent className="p-6">
                  <h3 className="text-base font-semibold mb-3 text-purple-300">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
