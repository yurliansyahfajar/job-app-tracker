
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ImageTabs from "@/components/image-tabs";
import Link from "next/link";


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-32">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-black text-6xl font-bold mb-6">
              Cara Efektif untuk track lamaran kerja kamu!
            </h1>
            <p className="text-muted-foreground mb-10 text-xl">
              Dengan JobTrack, kamu bisa dengan mudah mengelola dan memantau semua lamaran kerja kamu dalam satu tempat
            </p>
            <div className="flex flex-col items-center gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="h-12 px-8 text-lg font-medium bg-blue-600 hover:bg-blue-700">
                  Mulai Sekarang <ArrowRight className="ml-1" />
                </Button>
              </Link>
              <p className="text-sm text-muted-foreground mt-2">
                Gratis untuk digunakan
              </p>
            </div>
          </div>
        </section>
        {/*Hero images Section*/}
        <ImageTabs />
      </main>
    </div>
  );
}
