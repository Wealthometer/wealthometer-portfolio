import type { ElementType } from "react"

// Renders text as words and letters so the motion layer can animate each letter.
// Screen readers get the plain text from aria-label; the letters are hidden from them.
export default function Split({
  text,
  as: Tag = "span",
  className,
  id,
  lines,
}: {
  text: string
  as?: ElementType
  className?: string
  id?: string
  /** Put each line (split on "/") in its own block. */
  lines?: boolean
}) {
  const parts = lines ? text.split("/").map((l) => l.trim()) : [text]
  const label = parts.join(" ")
  return (
    <Tag id={id} className={className} data-split="" aria-label={label}>
      {parts.map((line, li) => (
        <span key={li} className={lines ? "split-line" : undefined} aria-hidden="true">
          {line.split(" ").map((word, wi, arr) => (
            <span key={wi}>
              <span className="sw">
                {Array.from(word).map((ch, ci) => (
                  <span key={ci} className="ch">{ch}</span>
                ))}
              </span>
              {wi < arr.length - 1 ? " " : null}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
