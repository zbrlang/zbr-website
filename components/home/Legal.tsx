import Shell from "./Shell";

type Props = { title: string; word: string; updated: string; children: React.ReactNode };

export default function Legal({ title, word, updated, children }: Props) {
  return (
    <Shell title={title} word={word} lead={<>{title}. Last updated: {updated}</>}>
      <div className="section legal-body">{children}</div>
    </Shell>
  );
}
