import { fonts } from "@/components/home/fonts";
import { tree } from "@/lib/docs";
import Frame from "@/components/docs/Frame";
import "./docs.css";

const THEME = `if(localStorage.getItem("docs-theme")==="light"){document.documentElement.classList.replace("dark","light")}`;

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`docs ${fonts}`}>
      <script dangerouslySetInnerHTML={{ __html: THEME }} />
      <Frame tree={tree()}>{children}</Frame>
    </div>
  );
}
