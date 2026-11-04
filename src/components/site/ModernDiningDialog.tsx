import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MODERN_DINING_PARAGRAPHS, MODERN_DINING_TITLE } from "./modernDiningCopy";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ModernDiningDialog = ({ open, onOpenChange }: Props) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-w-xl bg-cream text-charcoal border-brass">
      <DialogHeader>
        <p className="text-[11px] uppercase tracked text-brass">Dispelling the myth</p>
        <DialogTitle className="font-serif text-3xl text-charcoal">{MODERN_DINING_TITLE}</DialogTitle>
        <DialogDescription className="sr-only">Why Glass House is modern dining for everyone.</DialogDescription>
      </DialogHeader>
      <div className="space-y-4 text-base leading-relaxed">
        {MODERN_DINING_PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}
      </div>
      <Link
        to="/modern-dining-not-fine-dining"
        onClick={() => onOpenChange(false)}
        className="mt-2 inline-block self-start text-[11px] uppercase tracked px-6 py-3 bg-brass text-charcoal hover:bg-brass/90 transition-colors"
      >
        Read more
      </Link>
    </DialogContent>
  </Dialog>
);

export default ModernDiningDialog;
