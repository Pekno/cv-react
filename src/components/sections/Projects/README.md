# Projects Section

This section showcases your personal or professional projects as a tile grid, highlighting your portfolio of work with descriptions, technologies and relevant links.

## Component Structure

```
src/components/sections/Projects/
├── Projects.tsx                # Main component
├── Projects.module.css         # Styles
├── Projects.types.ts           # Type definitions
└── README.md                   # This file
```

## Features

- Tile grid: featured tiles span 4x2 on a 6-column grid, other tiles 2x1
- If no project has `featured`, the first project is featured
- Project image per tile (missing images fall back to a brand gradient)
- Title, description, optional category, year and technology pills
- Status badge: "Active", or "Archived" when `live: false`
- One or several external links (live demo, source code, Docker Hub)
- Cursor-following glow on tiles (`SpotlightCard`)
- Responsive design for all device sizes

## Data Structure

The `Projects` section requires the following data structure:

```typescript
// In profile-data.ts
{
  sectionName: "projects",
  data: {
    projects: [
      {
        id: string;          // Project ID matching translation key
        image: string;       // Path to project image
        link?: string;       // Legacy single link (prefer `links`)
        linkTextKey?: string; // Legacy label key for `link` (e.g., "tryIt", "sourceCodeHere")
        links?: {            // Several links; takes precedence over `link` / `linkTextKey`
          url: string;
          labelKey: string;  // Key from `actions`; also picks the icon (sourceCodeHere → code, dockerHub → docker, others → arrow)
        }[];
        live?: boolean;      // false shows the "Archived" badge (default: true)
        featured?: boolean;  // Large tile at the top of the grid
        wide?: boolean;      // Non-featured tile spanning the full row (fills a gap at the end)
        technologies?: TechItem[]; // { name, icon } with icon a Simple Icons slug
        year?: string;       // Shown on the tile
      }
    ]
  }
}
```

## Translation Requirements

The `Projects` section requires the following translation keys:

```typescript
// In en.ts/fr.ts
sections: {
  projects: {
    intro: string;            // Introductory text for projects section
    items: {
      [projectId: string]: {
        title: string;        // Project title
        desc: string;         // Project description
        category?: string;    // Optional per-item category label
      }
    },
    actions: {
      tryIt: string;          // Text for "Try it" action links
      testIt: string;         // Text for "Test it" action links
      sourceCodeHere: string; // Text for "Source code" action links
      dockerHub: string;      // Text for "Docker Hub" action links
    },
    categories?: {            // Optional category labels
      [key: string]: string;
    },
    status?: {                // Optional badge labels (defaults: "Active" / "Archived")
      active: string;
      archived: string;
    }
  }
}
```

## Example Implementation

### Data Example (profile-data.ts)

```typescript
{
  sectionName: "projects",
  data: {
    projects: [
      {
        id: "projectA",
        image: "./src/assets/projects/projectA.webp",
        featured: true,
        year: "2024",
        technologies: [{ name: "Node.js", icon: "nodedotjs" }],
        links: [
          { url: "https://demo-link-for-projecta.com", labelKey: "tryIt" },
          { url: "https://github.com/username/projectA", labelKey: "sourceCodeHere" }
        ]
      },
      {
        id: "projectB",
        image: "./src/assets/projects/projectB.webp",
        link: "https://demo-link-for-projectb.com",
        linkTextKey: "tryIt"
      },
      {
        id: "projectC",
        image: "./src/assets/projects/projectC.webp",
        link: "https://test-environment-for-projectc.com",
        linkTextKey: "testIt"
      },
      {
        id: "projectD",
        image: "./src/assets/projects/projectD.webp",
        // No link for this project
        live: false // Shows the "Archived" badge
      }
    ]
  }
}
```

### Translation Example (en.ts)

```typescript
projects: {
  intro: "Here are some of my personal and professional projects that showcase my skills and interests.",
  items: {
    projectA: {
      title: "Task Management API",
      desc: "A REST API built with Node.js and Express that provides task management functionality.",
    },
    projectB: {
      title: "Weather Dashboard",
      desc: "A React application that displays current weather and forecasts for multiple locations.",
      category: "Frontend",
    },
    projectC: {
      title: "E-commerce Platform",
      desc: "A full-stack e-commerce solution with a React frontend and Django backend.",
    },
    projectD: {
      title: "Algorithm Visualizer",
      desc: "An educational tool that visualizes sorting and pathfinding algorithms.",
    }
  },
  actions: {
    tryIt: "Try it here",
    testIt: "Test it there",
    sourceCodeHere: "Source code"
  },
  categories: {
    frontend: "Frontend",
    backend: "Backend",
    fullstack: "Full Stack"
  }
}
```

## Component Usage

The `Projects` component is automatically registered using the `registerSection` decorator:

```typescript
export default createRegisteredSection<ProjectsProps>('projects', ProjectsSectionComponent);
```

## Implementation Details

### Tile Grid

Tiles are laid out on a 6-column CSS grid. Featured tiles (4x2) come first and alternate left/right; other tiles (2x1) follow. Details (description, technologies, links) are revealed on hover/focus.

### Link Handling

The component dynamically renders appropriate link text based on each link's `labelKey` (or the legacy `linkTextKey`):

- `tryIt` for links to live demos
- `testIt` for links to test environments
- `sourceCodeHere` for links to repositories
- `dockerHub` for Docker Hub images

### Helper Functions

- `itemKey(id, property)` — builds translation key for a project item
- `actionKey(action)` — builds translation key for an action label
- `categoryKey(key)` — builds translation key for a category label

## Styling

The component uses CSS modules (`Projects.module.css`) and the shared `SpotlightCard` for the cursor-following glow.

## Accessibility Considerations

- Links are real anchors, reachable by keyboard
- Alt text for project images derived from project titles

## Notes for Implementation

1. Use `links` for new projects; the legacy `link` + `linkTextKey` pair still works but `links` wins when both are set.

2. Each `labelKey` must match a key in the `actions` translation object.

3. Project images should have a consistent aspect ratio; a missing image falls back to a brand gradient.

4. The `categories` translation object, per-item `category` and `status` labels are optional and can be omitted.
