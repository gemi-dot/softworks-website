import { Download } from "lucide-react";

const filename = "Gemi_Irong_CV.pdf";

export function DownloadCVLink({ className }: { className: string }) {
  return (
    <a href={`/documents/${filename}`} download={filename} className={`${className} gap-2`}>
      <Download aria-hidden="true" className="size-4 shrink-0" />
      Download CV
    </a>
  );
}
