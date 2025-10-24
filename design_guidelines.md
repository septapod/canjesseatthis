# Design Guidelines: Jess's Food Checker

## Design Approach
**System**: Accessibility-First Design System inspired by Material Design principles, optimized for senior users (70+)

**Core Principles**:
- Maximum readability with extra-large typography
- High contrast for visual clarity
- Generous spacing for easy touch targets
- Immediate functionality without scrolling
- Familiar, predictable patterns

---

## Typography

**Font Family**: 
- Primary: 'Inter' or 'Roboto' via Google Fonts for exceptional readability

**Scale**:
- App Title: text-4xl to text-5xl (36-48px), font-bold
- Section Headers: text-2xl to text-3xl (24-30px), font-semibold
- Primary Input Label: text-xl (20px), font-medium
- Result Status (YES/NO): text-6xl to text-7xl (60-72px), font-bold
- Body Text/Explanations: text-lg to text-xl (18-20px), font-normal
- Educational Tips: text-base to text-lg (16-18px), font-normal
- Button Text: text-xl (20px), font-semibold
- History Items: text-lg (18px), font-normal

---

## Layout System

**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, and 16 for consistency
- Component padding: p-6 to p-8
- Section gaps: gap-8 to gap-12
- Button padding: px-12 py-6
- Card spacing: p-8
- Margin between sections: mb-12 to mb-16

**Container Structure**:
- Maximum width: max-w-4xl (optimized for tablet/desktop use)
- Centered layout: mx-auto
- Viewport padding: px-6 on mobile, px-8 on desktop
- Single column layout throughout (no multi-column complexity)

---

## Component Library

### Primary Search Section
- Large, prominent search input with text-2xl font size
- Input height: h-20 (80px minimum touch target)
- Rounded corners: rounded-xl
- Border width: border-2 for visibility
- Full width on mobile, constrained on desktop
- Search button: Large, prominent, min-w-48, h-20
- Button positioned adjacent to input on desktop, below on mobile

### Result Display Card
- Prominent visual indicator circle/badge (w-24 h-24)
- YES status with checkmark icon
- NO status with X icon
- Status text below icon in text-6xl
- Explanation section with generous line-height (leading-relaxed)
- Clear visual separation between status and explanation (border or spacing)
- Card style: rounded-2xl with subtle elevation

### Educational Tips Component
- Light background treatment for visual distinction
- Icon prefix (lightbulb or info icon from Heroicons)
- Bulleted list with text-lg
- Positioned after main result
- Collapsible on mobile (optional expansion)

### Recent Searches History
- List-based layout with generous spacing (gap-4)
- Each item as clickable card (min-h-16)
- Display food name and quick YES/NO indicator
- Maximum 5-7 recent items
- Clear all history option
- Scroll container if needed (max-h-96 overflow-y-auto)

### Navigation/Header
- Minimal: App title and optional info icon
- Sticky positioning for persistent branding
- Height: h-16 to h-20
- Simple, uncluttered

### Footer
- Minimal: "Made with care for folks who love Jess" or similar personal touch
- Small text: text-sm
- Centered, subtle

---

## Interaction Patterns

**Search Flow**:
1. User enters food name in large input field
2. Clicks prominent "Check Food" button
3. Loading state shows simple spinner with "Checking..." text
4. Result animates in smoothly (fade-in, no complex animations)
5. Educational tip appears below

**History Interaction**:
- Single tap/click to re-check a food
- Swipe or button to remove individual items

**Touch Targets**:
- Minimum 44px height for all interactive elements
- Prefer 60-80px for primary actions
- Generous spacing between clickable items (min gap-4)

---

## Visual Hierarchy

**Information Priority**:
1. Search input (most prominent)
2. YES/NO result status (largest, color-coded)
3. Explanation text (clear, readable)
4. Educational tips (supporting information)
5. Recent searches (contextual reference)

**Spatial Arrangement**:
- Vertical flow, single column
- Most important action (search) in top third of viewport
- Results display immediately below search
- History accessible via scroll or tab section

---

## Icons

**Library**: Heroicons via CDN (outline style for clarity)

**Required Icons**:
- Search/magnifying glass icon for search button
- Checkmark-circle for YES status
- X-circle for NO status
- Lightbulb or information icon for tips
- Clock or history icon for recent searches
- Trash icon for clear history

**Sizing**: w-8 h-8 minimum, w-12 h-12 for primary status icons

---

## Accessibility Implementation

- Semantic HTML throughout (main, section, article tags)
- ARIA labels for all interactive elements
- High contrast ratios (WCAG AAA where possible)
- Focus indicators: ring-4 with high contrast
- Keyboard navigation support for all interactions
- Screen reader announcements for result changes
- Error states with clear messaging (text-xl, prominent)

---

## Responsive Behavior

**Mobile (base)**:
- Full-width components with px-6 padding
- Stacked layout for input and button
- Touch-optimized spacing (larger gaps)

**Tablet (md:)**:
- Slightly constrained width (max-w-3xl)
- Input and button side-by-side if space permits

**Desktop (lg:)**:
- Maximum container width (max-w-4xl)
- Comfortable reading width for explanations
- Generous whitespace

---

## Performance Considerations

- Minimal animations (simple fades only)
- Instant feedback on interactions
- Optimistic UI updates where appropriate
- Loading states for AI responses (expected 1-3 seconds)

---

## Images

**No hero image required** - this is a utility-focused application where immediate functionality is paramount. All visual interest comes from typography, spacing, and the clear YES/NO status indicators.