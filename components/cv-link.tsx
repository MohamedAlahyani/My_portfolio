import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cvUrl } from "@/lib/portfolio-content"

export function CvLink() {
  if (cvUrl) {
    return <Button asChild variant="secondary"><a href={cvUrl} download><Download className="mr-2 h-4 w-4" />Download CV</a></Button>
  }

  return (
    <div className="inline-flex flex-col gap-2">
      <Button disabled variant="secondary"><Download className="mr-2 h-4 w-4" />Download CV</Button>
      <a href="mailto:mohamedalahiyani@gmail.com?subject=CV%20request" className="text-xs text-zinc-300 underline underline-offset-4 hover:text-white">CV available on request</a>
    </div>
  )
}
