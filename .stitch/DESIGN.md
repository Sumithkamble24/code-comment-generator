# DESIGN SYSTEM

## Overview
A sophisticated, high-fidelity dark mode web application for generating AI-powered Python code comments. The design aesthetic is "premium minimalistic" and heavily inspired by professional IDEs like VS Code, but with a more polished and modern web feel.

## Typography
- **Primary Font**: `Inter` or `Roboto` (sans-serif) for all UI text, headings, and buttons.
- **Monospace Font**: `Fira Code`, `JetBrains Mono`, or default `ui-monospace` for code input and output areas.

## Color Palette
- **Background**: Deep black (`#09090b` or `#000000`).
- **Surface**: Dark gray/slate (`#18181b` or `#1e1e1e`) for panels and cards.
- **Accents**: Electric Blue (`#3b82f6` or `#2563eb`) for primary buttons, highlights, and active states.
- **Text (Primary)**: Clean White (`#ffffff`) for maximum contrast and readability.
- **Text (Secondary)**: Light gray (`#A1A1AA` or `#9ca3af`) for placeholders, labels, and secondary information.
- **Borders**: Subtle, very dark gray (`#27272a`) to delineate sections without introducing noise.

## Layout Structure
Full-screen, single-page application structure:
1. **Top Bar (Header)**:
   - App logo/title on the left.
   - Primary "Generate Comments" button on the right (Electric Blue with subtle hover state and glow).
   - Minimalist divider separating from the main content.
2. **Main Workspace (Split View)**:
   - Divided into two equal-width panels (50/50 split), similar to a diff viewer or code editor split screen.
   - **Left Panel**: Input area. Label "Raw Python Code". Contains a large `<textarea>` or code-editor-style block.
   - **Right Panel**: Output area. Label "Commented Output". Contains a readonly display for the generated code.

## Component Specifics
- **Panels**: Should have slight rounded corners (e.g., `rounded-md` or `rounded-lg`) and a subtle inner shadow or border to give depth against the deep black background.
- **Buttons**: Should feel premium. The "Generate" button should use the electric blue accent, rounded corners, and have a smooth hover transition. Include a loading state (spinner or pulsing).
- **Code Areas**: Must use a monospace font. The background should be slightly different from the page background (e.g., `#1e1e1e`). They should take up the full available height of their respective panels. Include subtle line numbers if possible.

## Micro-interactions & Polish
- Use glassmorphism or subtle blurs for any overlays or sticky headers.
- All interactive elements should have hover states (e.g., slight background color change, opacity change).
- Focus states on inputs should be clear (using an electric blue ring).

## Output Goal
The generated Stitch screen should look like a production-ready, highly polished developer tool that a user would be willing to pay for.
