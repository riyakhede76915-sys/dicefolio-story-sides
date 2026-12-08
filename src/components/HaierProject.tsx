import { Download, ExternalLink, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import pdf from "@/assets/haier-crisis-plan.pdf.asset.json";
import page1 from "@/assets/haier-crisis-page-1.webp.asset.json";
import page2 from "@/assets/haier-crisis-page-2.webp.asset.json";
import page3 from "@/assets/haier-crisis-page-3.webp.asset.json";
import page4 from "@/assets/haier-crisis-page-4.webp.asset.json";
import page5 from "@/assets/haier-crisis-page-5.webp.asset.json";
import page6 from "@/assets/haier-crisis-page-6.webp.asset.json";
import page7 from "@/assets/haier-crisis-page-7.webp.asset.json";
import page8 from "@/assets/haier-crisis-page-8.webp.asset.json";
import page9 from "@/assets/haier-crisis-page-9.webp.asset.json";
import page10 from "@/assets/haier-crisis-page-10.webp.asset.json";

const pages = [page1, page2, page3, page4, page5, page6, page7, page8, page9, page10];

function PdfLinks() {
  return (
    <>
      <Button asChild variant="outline" className="min-h-11 bg-transparent">
        <a href={pdf.url} target="_blank" rel="noopener noreferrer"><ExternalLink />Open PDF</a>
      </Button>
      <Button asChild variant="outline" className="min-h-11 bg-transparent">
        <a href={pdf.url} download="Riya_Khede_Crisis.pdf"><Download />Download PDF</a>
      </Button>
    </>
  );
}

export function HaierProject() {
  return (
    <article className="mt-16 max-w-3xl overflow-hidden rounded-lg border border-ink/10 bg-card shadow-soft">
      <img src={page1.url} alt="Cover of Riya Khede’s PR Crisis Management Plan for Haier" width={1366} height={768} loading="lazy" decoding="async" className="aspect-video w-full object-contain" />
      <div className="p-6 sm:p-8">
        <p className="eyebrow text-muted-foreground">PR Project · PDF · 10 pages</p>
        <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">PR Crisis Management Plan – Haier</h2>
        <p className="mt-4 leading-relaxed">A strategic crisis communication plan covering crisis response, PR objectives, communication strategy, stakeholder management, media outreach and success measurement.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Dialog>
            <DialogTrigger asChild><Button className="min-h-11"><Eye />Preview PDF</Button></DialogTrigger>
            <DialogContent className="flex max-h-[90dvh] max-w-5xl flex-col gap-4 p-4 sm:p-6">
              <div className="pr-8">
                <DialogTitle className="font-serif text-2xl leading-tight">PR Crisis Management Plan – Haier</DialogTitle>
                <DialogDescription className="mt-2">Riya Khede · 10 pages · Original PDF: 20.1 MB</DialogDescription>
              </div>
              <div className="flex flex-wrap gap-3"><PdfLinks /></div>
              <div className="min-h-0 overflow-y-auto" tabIndex={0} aria-label="Complete ten-page project preview">
                <ol className="space-y-5">
                  {pages.map((page, i) => (
                    <li key={page.asset_id}>
                      <p className="mb-2 text-sm text-muted-foreground">Page {i + 1} of {pages.length}</p>
                      <img src={page.url} alt={`PR Crisis Management Plan – Haier, page ${i + 1}`} width={1366} height={768} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="aspect-video w-full object-contain" />
                    </li>
                  ))}
                </ol>
              </div>
            </DialogContent>
          </Dialog>
          <PdfLinks />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Original PDF · 20.1 MB</p>
      </div>
    </article>
  );
}