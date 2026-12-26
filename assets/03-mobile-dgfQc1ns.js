const e=`<!--
Draft 2 · Proptifi case study 3 of 3
Status tag: Shipped · Read time: 3 min
Overlay card one-liner: Asked to design Proptifi's missing mobile screens, and delivered them in a week, ahead of launch
Structure: decision stories (title, hook, before, decision, after, result). Each story ends with an honest Result line.
[TODO] = needs the user's input. [IMAGE] = screen or diagram to add.
-->

# 40+ mobile screens in one week

With launch approaching, I opened Proptifi on my phone and found it had no mobile design. I was an intern, about a month in, and I asked to design it myself. Proptifi launched with my screens for nearly every page.

\`Shipped\` · 3 min read

[HERO: proptifi/mobile-fresh-look-upload]
Caption: A Proptifi tool on mobile · Tool capsules, the three steps, and the main navigation on one screen
Alt text: Proptifi's mobile Fresh Look screen: a row of tool buttons at the top, a three-step progress bar, an upload area, and a bottom navigation bar.

---

**Summary**

- **Problem:** The desktop design was finished, but nobody had designed mobile, and the estimate for doing it was about a month.
- **What shipped:** Around 40–45 mobile screens, designed in one week. Proptifi launched with them.
- **What wasn't measured:** How mobile visitors used the product wasn't tracked.

**My part**

- I found the problem on my own phone and raised it in standup.
- I asked the founders to let me design mobile, instead of waiting for the outsourced designer, and got the work after a one-screen trial.
- I designed the mobile version of nearly every page after sign-in, reusing the existing desktop components.
- Role: Product Design Intern. The work led to a full-time role as Product Designer, from December 2025.

---

## Asking for the work

Launch was approaching, and half the product hadn't been designed.

I joined Proptifi as a Product Design Intern in September 2025. An outsourced freelancer had designed the website, and the team was preparing to launch. About a month in, I opened the site on my phone and saw that it wasn't responsive. I raised it in standup. The founders asked the freelancer to design the mobile version, and the estimate was another month.

I asked if I could do it instead. The founders gave me one screen to design first. They approved it, and I went on to design the rest.

**Result:** I had it done in a week, and Proptifi launched with it. After this work, I was offered a full-time role as a Product Designer, which started in December 2025.

## One template instead of 40 designs

Around 40–45 screens in a week was only possible if most of them were, underneath, the same screen.

Almost every page after sign-in needed a mobile version:

- the Dashboard
- All Tools, with six tools at launch
- the Gallery and the Library
- the Profile section, about five screens

Each tool had about five screens.

I made two choices. First, reuse instead of reinvent: the desktop components already existed, so my job was to resize and rearrange them for a small screen, not to create a new design. Second, design the tool flow once. Every tool followed the same three steps:

1. **Upload a photo.**
2. **Select:** a preset style for most tools, or objects in the photo for Colours & Textures and Precision Plus.
3. **Generate the results.**

The text-to-image tool was the one exception: you wrote a prompt, then generated. A progress bar at the top shows the steps, so users always know where they are.

[DIAGRAM: tool-template]
Caption: The template behind every tool · One flow, adapted for each tool's second step
Alt text: A three-step flow, upload, select, generate, with the select step branching into choosing a style or selecting objects, and a separate two-step flow for text-to-image.

[IMAGE: proptifi/mobile-fresh-look-upload, proptifi/mobile-colors-textures-upload, proptifi/mobile-text-to-image-prompt]
Caption: Three tools, one template · Fresh Look and Colours & Textures share the three steps; Text to Image uses two
Alt text: Three Proptifi mobile screens side by side. Fresh Look and Colors and Textures each show the tool capsules, a three-step progress bar, and an upload area. Text to Image shows a two-step progress bar, Enter Prompt and Generate, with a prompt describing a minimalist bedroom.

**Result:** Six tools didn't need six separate designs. That is what made a week possible.

## Six tools on a small screen

The hardest problem was making six tools easy to reach without getting in the way of the tool you were using. It also had to leave room, because more tools were planned.

I put the tools in a row of capsules at the top of each tool screen. The current tool is highlighted, and the next ones continue past the edge of the screen. That shows there are more, and leaves room for new tools to join the row without a redesign.

Moving between the main areas of the product (Dashboard, All Tools, Library, and Gallery) stayed in the bottom navigation bar. Switching tools and moving around the product were kept as two separate controls.

[DIAGRAM: mobile-annotated]
Caption: Two kinds of navigation · Capsules switch tools; the bottom bar moves between areas
Alt text: The mobile Fresh Look screen with labels marking the tool capsules, the three-step progress bar, and the bottom navigation.

[IMAGE: proptifi/fresh-look-desktop, proptifi/fresh-look-mobile]
Caption: Fresh Look on desktop and mobile · The same components, rearranged
Alt text: The Fresh Look upload screen on desktop, with a tool sidebar on the left, beside the mobile version, where the tools become a row of capsules at the top and the main navigation moves to a bottom bar.

**Result:** It shipped at launch. After launch, three new tools were added and two were merged into one. The new tools joined the capsule row without a redesign. How mobile visitors used it wasn't tracked. With tracking, I'd have looked at:

- the share of mobile visitors who get from uploading a photo to a first result
- how often mobile users switch between tools
- mobile bounce rate

## What I'd change

To finish in a week, I traded checking whether the UX was right. I resized and rearranged what already existed without stopping to question each decision for mobile. With more time, I'd start from the UX of every decision on these screens, then move the components.

---

**Previous:** When the AI stopped being the advantage ←
**More stories:** Explore the gallery →
`;export{e as default};
