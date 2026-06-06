import { ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-4 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <img src="/bot-logo.png" alt="" className="w-6 h-6 rounded" />
          <span>
            Synth &copy; {new Date().getFullYear()} &middot; Built with care by{" "}
            <a
              href="https://compicfy.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400 hover:underline">
              ComPicfy
            </a>
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a
            href="/support"
            className="hover:text-foreground transition-colors">
            Support
          </a>
          <a href="/terms" className="hover:text-foreground transition-colors">
            Terms
          </a>
          <a
            href="/privacy"
            className="hover:text-foreground transition-colors">
            Privacy
          </a>
          <a
            href="https://discord.gg/7WPGMb696N"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors">
            Discord
          </a>
          <a
            href="https://top.gg/bot/1508259021180637306"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors">
            top.gg
          </a>
        </div>
      </div>
    </footer>
  );
}
