# Initiatives Section

A grid of cards for work you started yourself, outside a job description: open-source tools, internal guidelines, talks. Each card shows a small label (kind · year), a title, a short description, optional tech pills and an optional link.

## Data

```ts
{
  sectionName: "initiatives",
  data: {
    items: [
      {
        id: "mcpServer",           // key into the translations
        year: "2025",              // optional
        links: [{ url: "https://github.com/you/repo", labelKey: "github" }], // optional
        image: demoGif,            // optional; or { en: demoEn, fr: demoFr } per language. The card then spans the full row
        technologies: [{ name: "TypeScript", icon: "typescript" }], // optional
      },
    ],
  },
}
```

## Translations

```ts
menu: { initiatives: "AI Initiatives" },
sections: {
  initiatives: {
    intro: "Optional lead. Company names link to their experience card, **text** gets the brand gradient",
    actions: { github: "View on GitHub", npm: "View on npm" }, // labels for links[].labelKey
    items: {
      mcpServer: {
        kind: "Open source",       // optional label above the title
        title: "MCP server for code reviews",
        desc: "One or two sentences.",
      },
    },
  },
}
```
