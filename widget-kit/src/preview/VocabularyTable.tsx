import { VOCABULARY } from '../vocabulary'

const titles: Record<keyof typeof VOCABULARY, string> = {
  SIZES: 'Sizes',
  STATES: 'States',
  SLOTS: 'Slots',
  TONES: 'Tones',
  PARTS: 'Parts'
}

/** Renders src/vocabulary.ts so the docs never drift from the code. */
export function VocabularyTable({ group }: { group: keyof typeof VOCABULARY }): React.JSX.Element {
  const entries = Object.entries(VOCABULARY[group]) as [string, string][]
  return (
    <table>
      <thead>
        <tr>
          <th>{titles[group].slice(0, -1)}</th>
          <th>Meaning</th>
        </tr>
      </thead>
      <tbody>
        {entries.map(([word, meaning]) => (
          <tr key={word}>
            <td>
              <code>{word}</code>
            </td>
            <td>{meaning}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
