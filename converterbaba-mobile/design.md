# ConverterBaba Mobile App - Design Plan

## Overview
ConverterBaba is a comprehensive file conversion and PDF manipulation tool suite. The mobile app brings all conversion capabilities to iOS and Android with a clean, modern interface optimized for one-handed use.

## Design Principles
- **Mobile-First**: Portrait orientation (9:16) with thumb-friendly touch targets
- **Simplicity**: Minimal navigation, quick access to tools
- **Clarity**: Clear tool descriptions and supported formats
- **Performance**: Fast conversions with progress feedback

## Color Palette
- **Primary**: #007AFF (iOS Blue) - for buttons, links, and key actions
- **Secondary**: #5AC8FA (Light Blue) - for highlights and accents
- **Success**: #34C759 (Green) - for successful conversions
- **Error**: #FF3B30 (Red) - for errors and warnings
- **Background**: #FFFFFF (Light) / #1C1C1E (Dark)
- **Surface**: #F2F2F7 (Light) / #2C2C2E (Dark)
- **Text Primary**: #000000 (Light) / #FFFFFF (Dark)
- **Text Secondary**: #666666 (Light) / #CCCCCC (Dark)

## Screen List

### 1. Home Screen
- **Purpose**: Main entry point, browse and access all tools
- **Content**:
  - Search bar to find tools
  - Category tabs (All, PDF, Excel, Images, Audio/Video, Utilities)
  - Grid of tool cards (2 columns)
  - Each card shows: tool icon, name, description, "Use Tool" button
  - Popular tools badge for frequently used tools

### 2. Tool Detail Screen
- **Purpose**: Perform file conversion for a specific tool
- **Content**:
  - Tool title and description
  - Supported input/output formats
  - File upload area (drag & drop on web, tap to select on mobile)
  - Progress indicator during conversion
  - Download button for converted file
  - Recent conversions list (optional)

### 3. Tools List Screen
- **Purpose**: View all available tools with filtering
- **Content**:
  - Search bar
  - Category filter buttons
  - Full list of tools with descriptions
  - "Use Tool" button for each tool

### 4. About/Info Screen
- **Purpose**: Information about the app and privacy
- **Content**:
  - App description
  - How it works (3-step process)
  - Security & privacy information
  - Contact and support links

## Key User Flows

### Flow 1: Convert a File
1. User opens app → Home screen
2. User searches or browses for tool (e.g., "PDF to JPG")
3. User taps "Use Tool" button → Tool Detail screen
4. User uploads file (tap upload area)
5. App shows progress indicator
6. User sees success message
7. User downloads converted file

### Flow 2: Browse Tools by Category
1. User opens app → Home screen
2. User taps category tab (e.g., "PDF Utilities")
3. Screen filters to show only tools in that category
4. User can tap any tool to use it

### Flow 3: Search for Tool
1. User opens app → Home screen
2. User taps search bar
3. User types tool name (e.g., "compress")
4. Results appear in real-time
5. User taps tool to use it

## Layout Specifications

### Home Screen Layout
```
┌─────────────────────┐
│ ConverterBaba       │  Header with logo
├─────────────────────┤
│ [Search tools...]   │  Search bar
├─────────────────────┤
│ All | PDF | Excel...│  Category tabs (scrollable)
├─────────────────────┤
│ ┌──────┐ ┌──────┐  │
│ │ TXT  │ │ PDF  │  │  Tool cards (2 columns)
│ │ PDF  │ │ TXT  │  │
│ └──────┘ └──────┘  │
│ ┌──────┐ ┌──────┐  │
│ │DOCX  │ │ JPG  │  │
│ │ PDF  │ │ PDF  │  │
│ └──────┘ └──────┘  │
└─────────────────────┘
```

### Tool Detail Screen Layout
```
┌─────────────────────┐
│ < PDF to JPG        │  Header with back button
├─────────────────────┤
│ Convert PDF pages   │  Tool description
│ to JPG images       │
├─────────────────────┤
│ Supported formats:  │  Format info
│ Input: PDF          │
│ Output: JPG         │
├─────────────────────┤
│  ┌─────────────────┐ │
│  │  Upload File    │ │  Upload area
│  │ Tap to browse   │ │
│  └─────────────────┘ │
├─────────────────────┤
│ [Download Result]   │  Action button (after conversion)
└─────────────────────┘
```

## Typography
- **Title (32pt)**: App title, screen titles
- **Subtitle (20pt)**: Section headers, tool names
- **Body (16pt)**: Descriptions, regular text
- **Caption (12pt)**: Helper text, format info
- **Line Height**: 1.4× font size for readability

## Spacing
- **Padding**: 16pt standard, 12pt compact, 24pt large
- **Gap**: 8pt between elements, 16pt between sections
- **Safe Area**: Respect notches and home indicators

## Touch Targets
- **Minimum**: 44pt × 44pt for buttons
- **Tool Cards**: 160pt × 180pt (with padding)
- **Upload Area**: Full width, 120pt height

## Component Styles
- **Buttons**: 
  - Primary: #007AFF background, white text, 8pt radius
  - Secondary: transparent background, #007AFF text
  - Disabled: opacity 0.5
- **Cards**: 
  - 12pt border radius
  - 1pt border in light gray
  - 8pt padding
- **Input Fields**:
  - 8pt border radius
  - Light gray background
  - 12pt padding

## Navigation Structure
- **Tab Bar**: Not needed for this app (single-purpose)
- **Modal**: Tool detail screen opens as full-screen modal
- **Back Navigation**: Always available on detail screens

## Accessibility
- All text has sufficient contrast (WCAG AA)
- Touch targets are at least 44pt
- Icons have text labels
- Color is not the only indicator of state
- Focus indicators for keyboard navigation

## Performance Considerations
- Lazy load tool images
- Cache tool list
- Show progress during file conversion
- Limit file size with clear error messages
- Handle network errors gracefully
