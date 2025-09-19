"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, MessageSquare, ClipboardCopy, Check } from "lucide-react";

interface SocialShareButtonsProps {
  title: string;
  slug: string;
}

export default function SocialShareButtons({ title, slug }: SocialShareButtonsProps) {
  const [isClient, setIsClient] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  const fullUrl = `${window.location.origin}/noticias/${slug}`;
  const encodedUrl = encodeURIComponent(fullUrl);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
  };

  const handleCopy = () => {
    const textToCopy = `${title} ${fullUrl}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2500);
    }).catch(err => {
      console.error('Error al copiar el enlace: ', err);
      alert("No se pudo copiar el enlace.");
    });
  };

  return (
    <div className="my-8 border-t border-b border-gray-200 py-4">
      <h3 className="text-lg font-semibold text-center text-gray-800 mb-4">
        Compartir Noticia
      </h3>
      <div className="flex justify-center items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Compartir en Facebook">
            <Facebook className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Compartir en Twitter">
            <Twitter className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="outline" size="icon" asChild>
          <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Compartir en WhatsApp">
            <MessageSquare className="h-5 w-5" />
          </a>
        </Button>
        <Button variant="outline" size="icon" onClick={handleCopy} aria-label="Copiar enlace">
          {copied ? <Check className="h-5 w-5 text-green-500" /> : <ClipboardCopy className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
