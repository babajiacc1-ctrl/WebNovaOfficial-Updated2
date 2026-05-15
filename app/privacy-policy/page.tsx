import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Shield, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-24 container px-6 mx-auto max-w-3xl">
        <div className="mb-12">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-8 hover:text-primary">
              ← Kembali ke Utama
            </Button>
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="text-primary" size={24} />
            </div>
            <h1 className="font-space font-bold text-4xl tracking-tighter uppercase">
              Privacy Policy
            </h1>
          </div>
          <div className="h-1 w-20 bg-primary rounded-full mb-8 shadow-[0_0_8px_rgba(108,71,255,0.8)]" />
        </div>

        <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
          <p>
            Webnova menghormati privasi anda. Maklumat yang dikumpul melalui borang ini (nama dan nombor telefon) hanya digunakan untuk tujuan menghubungi anda berkaitan perkhidmatan kami. Kami tidak akan berkongsi maklumat peribadi anda dengan pihak ketiga.
          </p>

          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 mt-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl transition-all group-hover:bg-primary/20" />
            <div className="relative flex items-start gap-4">
              <div className="shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                <AlertCircle className="text-primary" size={18} />
              </div>
              <div>
                <h3 className="font-space font-bold text-foreground text-2xl mb-2 tracking-tight">
                  SILA AMBIL PERHATIAN
                </h3>
                <p className="font-bold text-primary text-xl">
                  Serious buyer only !!!! SILA ISI FORM
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-white/5">
          <Link href="/#pricing">
            <Button className="rounded-full px-8 py-6 text-lg bg-primary hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(108,71,255,0.4)]">
              Lihat Pakej Sekarang
            </Button>
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
