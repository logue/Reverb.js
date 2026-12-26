import { useDark } from '@rspress/core/runtime';
import { useEffect, useId, useState } from 'react';

type MermaidProps = {
  /** Diagram source. */
  chart: string;
  /** Text alternative of the diagram. */
  label: string;
};

/** Renders a Mermaid diagram in the browser. Until then, and in `llms.txt`, it shows the source. */
export function Mermaid({ chart, label }: MermaidProps) {
  const [svg, setSvg] = useState('');
  const dark = useDark();
  const id = `mermaid-${useId().replaceAll(/[^\w-]/g, '')}`;

  useEffect(() => {
    let active = true;

    async function render(): Promise<void> {
      try {
        // Loaded on demand because Mermaid is large.
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({ startOnLoad: false, theme: dark ? 'dark' : 'neutral' });
        const result = await mermaid.render(id, chart);
        if (active) setSvg(result.svg);
      } catch (error) {
        console.error('Failed to render the diagram.', error);
      }
    }
    void render();

    return () => {
      active = false;
    };
  }, [chart, dark, id]);

  if (import.meta.env.SSG_MD) return <>{`\n\`\`\`mermaid\n${chart}\n\`\`\`\n`}</>;
  if (!svg) return <pre>{chart}</pre>;

  return <div role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: svg }} />;
}
