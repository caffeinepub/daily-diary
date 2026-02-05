# Specification

## Summary
**Goal:** Fix the Calendar page layout so the calendar is immediately visible at the top, and add a localized “Today: <date>” label above the calendar.

**Planned changes:**
- Reorder/update the Calendar page layout so the calendar section renders above the entries list on all breakpoints and is visible within the initial viewport (without requiring scroll at typical sizes).
- Add a localized “Today: <formatted date>” label above (or in the header area of) the calendar section, formatted using the active locale and remaining visible regardless of calendar selection.

**User-visible outcome:** On the Calendar page, users see the calendar at the top without scrolling, and a clear localized “Today: <date>” label displayed above it.
