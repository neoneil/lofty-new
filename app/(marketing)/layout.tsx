import Navbar from "@/features/shared/components/navbar";
import Footer from "@/features/shared/components/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="relative z-10 flex min-h-screen flex-col">

      <Navbar />

      <main className="flex-1 pt-14 lg:pt-16">

        {children}

      </main>

      <Footer />

    </div>
  );

}