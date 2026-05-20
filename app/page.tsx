import Link from 'next/link';
import { ArrowRight, Wand2, Layers, Zap, Image as ImageIcon, FileText, Video, Music, Phone, Mail, Menu, Cloud } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { DemoVideo } from '@/app/components/DemoVideo';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-1/4 w-[150%] h-[50vh] bg-gradient-to-b from-purple-900/20 via-blue-900/10 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vh] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse duration-10000" />
      <div className="absolute bottom-0 right-1/4 w-[40vw] h-[60vh] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center">
              <Wand2 className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">MagicLayer Studio</span>
            <span className="hidden sm:inline-block ml-2 px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 text-xs font-semibold">
              by LayerOS
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-white transition-colors">How it works</Link>
            <Link href="#about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block">
              Log in
            </Link>
            <Link href="/editor">
              <Button className="bg-white text-black hover:bg-gray-200 rounded-full font-semibold">
                Open Studio
              </Button>
            </Link>
            
            {/* Mobile Menu */}
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger className="p-2 text-white">
                  <Menu className="h-6 w-6" />
                </SheetTrigger>
                <SheetContent side="right" className="bg-[#030712] border-white/10 p-6 flex flex-col gap-6 w-64">
                  <SheetTitle className="text-white font-bold text-xl mb-4">Menu</SheetTitle>
                  <Link href="#features" className="text-lg text-gray-300 hover:text-white">Features</Link>
                  <Link href="#how-it-works" className="text-lg text-gray-300 hover:text-white">How it works</Link>
                  <Link href="#about" className="text-lg text-gray-300 hover:text-white">About Us</Link>
                  <Link href="#contact" className="text-lg text-gray-300 hover:text-white">Contact Us</Link>
                  <Link href="/login" className="text-lg text-gray-300 hover:text-white sm:hidden mt-4 pt-4 border-t border-white/10">Log in</Link>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-32 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-purple-300 mb-8 backdrop-blur-sm">
          <Zap className="h-4 w-4" />
          <span>LayerOS: The Next Generation Universal AI Editor</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-8 leading-[1.1]">
          Everything is an <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-500 to-blue-500">
            Editable Layer.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-medium">
          Upload any Image, PDF, Video, or Website. Our AI instantly extracts objects, text, and backgrounds into fully editable Magic Layers.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both">
          <Link href="/editor">
            <Button size="lg" className="h-14 px-8 bg-white text-black hover:bg-gray-200 rounded-full font-semibold text-lg gap-2">
              Open Studio Free <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Dialog>
            <DialogTrigger render={<button className="h-14 px-8 rounded-full font-semibold text-lg border border-white/20 hover:bg-white/10 gap-2 flex items-center justify-center transition-colors" />}>
              View Demo
            </DialogTrigger>
            <DialogContent className="max-w-4xl p-0 bg-black border-white/10 overflow-hidden sm:rounded-2xl shadow-2xl shadow-purple-500/20">
              <DialogTitle className="sr-only">MagicLayer Studio Demo Video</DialogTitle>
              <div className="aspect-video w-full bg-[#030712] relative flex items-center justify-center overflow-hidden">
                <DemoVideo />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Browser Mockup */}
        <div className="mt-24 relative mx-auto max-w-5xl">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/20 to-transparent blur-3xl rounded-3xl" />
          <div className="relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl overflow-hidden aspect-[16/9] flex flex-col">
            {/* Mockup Header */}
            <div className="h-10 sm:h-12 border-b border-white/10 flex items-center px-3 sm:px-4 gap-2 bg-white/5">
              <div className="flex gap-1.5 hidden sm:flex">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="mx-auto bg-black/30 rounded-md px-4 sm:px-32 py-1.5 text-xs text-gray-500 flex items-center justify-center gap-2 border border-white/5 w-full sm:w-auto overflow-hidden text-ellipsis whitespace-nowrap">
                <Lock className="w-3 h-3 shrink-0" /> <span className="truncate">magiclayer.studio/editor</span>
              </div>
            </div>
            {/* Mockup Body */}
            <div className="flex-1 p-4 sm:p-8 flex items-center justify-center relative overflow-hidden">
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/30 rounded-full blur-[80px]" />
               
               {/* Decorative layers showing the "magic extract" concept */}
               {/* Decorative layers showing the "magic extract" concept */}
               <div className="relative w-full max-w-[600px] aspect-[3/2]">
                  {/* Background Layer */}
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 to-black rounded-lg border border-white/10 shadow-2xl transform -translate-x-[5%] translate-y-[5%] rotate-[-6deg] hover:rotate-0 hover:translate-x-0 hover:translate-y-0 transition-all duration-500 flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 sm:h-12 sm:w-12 text-white/20" />
                  </div>
                  {/* Object Layer */}
                  <div className="absolute inset-[10%] bg-blue-500/20 backdrop-blur-md rounded-lg border border-blue-400/30 shadow-2xl transform translate-x-[2%] -translate-y-[2%] rotate-[3deg] hover:rotate-0 hover:translate-x-0 hover:translate-y-0 transition-all duration-500 flex items-center justify-center">
                    <Layers className="h-8 w-8 sm:h-12 sm:w-12 text-blue-400" />
                  </div>
                  {/* Text Layer */}
                  <div className="absolute inset-[20%] bg-purple-500/20 backdrop-blur-xl rounded-lg border border-purple-400/40 shadow-2xl transform translate-x-[8%] -translate-y-[6%] rotate-[8deg] hover:rotate-0 hover:translate-x-0 hover:translate-y-0 transition-all duration-500 flex items-center justify-center">
                    <span className="text-xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-200 to-white">Magic Text</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Grid */}
      <section id="features" className="border-t border-white/5 bg-black/40 relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">One Editor. <span className="text-purple-400">Any File Format.</span></h2>
            <p className="text-gray-400 text-lg">Stop jumping between Figma, Photoshop, and Premiere.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<ImageIcon className="h-6 w-6 text-blue-400" />}
              title="Image Mode"
              desc="Extract subjects, remove backgrounds, and edit like Photoshop."
            />
            <FeatureCard 
              icon={<FileText className="h-6 w-6 text-red-400" />}
              title="PDF Mode"
              desc="Break down PDFs into editable text, layouts, and images."
            />
            <FeatureCard 
              icon={<Video className="h-6 w-6 text-purple-400" />}
              title="Video Mode"
              desc="Separate motion layers and edit frames directly on the canvas."
            />
            <FeatureCard 
              icon={<Music className="h-6 w-6 text-green-400" />}
              title="Audio Mode"
              desc="Isolate vocals, instruments, and speech with AI stem separation."
            />
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="border-t border-white/5 bg-[#030712] relative z-10 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How it <span className="text-purple-400">Works</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">It's as simple as uploading a file. Our proprietary AI handles the complex extraction and layer separation automatically.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 text-center relative overflow-hidden group hover:border-blue-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl group-hover:text-blue-400 transition-colors">1</div>
              <div className="h-16 w-16 mx-auto rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 group-hover:scale-110 transition-transform">
                <Cloud className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Upload Any File</h3>
              <p className="text-gray-400">Drag and drop your image, PDF, or video directly into the studio workspace.</p>
            </div>
            
            {/* Step 2 */}
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 text-center relative overflow-hidden group hover:border-purple-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl group-hover:text-purple-400 transition-colors">2</div>
              <div className="h-16 w-16 mx-auto rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform">
                <Wand2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Magic Extract</h3>
              <p className="text-gray-400">Our AI instantly analyzes and decomposes the file into separate, fully editable semantic layers.</p>
            </div>
            
            {/* Step 3 */}
            <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 text-center relative overflow-hidden group hover:border-fuchsia-500/30 transition-colors">
              <div className="absolute top-0 right-0 p-4 opacity-10 font-black text-6xl group-hover:text-fuchsia-400 transition-colors">3</div>
              <div className="h-16 w-16 mx-auto rounded-2xl bg-fuchsia-500/10 flex items-center justify-center mb-6 text-fuchsia-400 group-hover:scale-110 transition-transform">
                <Layers className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Edit & Export</h3>
              <p className="text-gray-400">Tweak text, replace backgrounds, apply effects, and export in your preferred format.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="border-t border-white/5 bg-black/40 relative z-10 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-purple-300 mb-8 backdrop-blur-sm">
            <span>About Us</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Pioneering the Future of <span className="text-purple-400">Creation</span></h2>
          <div className="text-gray-300 text-lg leading-relaxed space-y-6">
            <p>
              MagicLayer Studio was born out of a simple frustration: why do creatives have to jump between five different complex tools just to make a single piece of content?
            </p>
            <p>
              We are a dedicated team of designers, engineers, and AI researchers who believe that powerful editing should be accessible, intuitive, and unified. With our proprietary AI decomposition engine, we are tearing down the walls between image, video, and audio editing.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-white/5 bg-black/60 relative z-10 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-blue-300 mb-8 backdrop-blur-sm">
            <span>Contact Us</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Get in <span className="text-blue-400">Touch</span></h2>
          <p className="text-gray-400 text-lg mb-12">Have questions or want to learn more about MagicLayer Studio? We'd love to hear from you.</p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="tel:6290873841" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-colors p-6 rounded-2xl border border-white/10 w-full sm:w-auto min-w-[280px]">
              <div className="h-12 w-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400">Phone</p>
                <p className="text-lg font-medium">6290873841</p>
              </div>
            </a>
            
            <a href="mailto:loginbot42@gmail.com" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 transition-colors p-6 rounded-2xl border border-white/10 w-full sm:w-auto min-w-[280px]">
              <div className="h-12 w-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400">Email</p>
                <p className="text-lg font-medium">loginbot42@gmail.com</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/50 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm font-medium">
            &copy; {new Date().getFullYear()} LayerOS. Made by Sakshi Joshi.
          </p>
          <div className="flex items-center gap-6 text-sm font-medium text-gray-400">
            <Link href="#about" className="hover:text-white transition-colors">About Us</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-colors group">
      <div className="h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

// Simple Lock icon since it wasn't imported from lucide-react at the top
function Lock(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}
