/** Text in both languages; CSS shows the chosen one, so no script is needed. */
export default function T({ me, en }: { me: React.ReactNode; en: React.ReactNode }) {
  return (
    <>
      <span data-l="me">{me}</span>
      <span data-l="en" lang="en">{en}</span>
    </>
  );
}
