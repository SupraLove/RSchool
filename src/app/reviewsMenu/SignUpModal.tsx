"use client";

import SignUpForm from "@/components/section/section-one/SignUpForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@/components/ui/visually-hidden";

interface SignUpModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function SignUpModal({ open, onOpenChange }: SignUpModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <VisuallyHidden>
            <DialogTitle>Записаться на бесплатное занятие</DialogTitle>
          </VisuallyHidden>
        </DialogHeader>
        <SignUpForm />
      </DialogContent>
    </Dialog>
  );
}
