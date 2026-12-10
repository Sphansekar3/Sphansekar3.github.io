const e=`<!--
Draft 2 · Proptifi case study 2 of 3
Status tag: Shipped, not validated · Read time: 5 min
Overlay card one-liner: Refocused Proptifi on three audiences after sign-ups brought no paying customers
Structure: decision stories (title, hook, before, decision, after, result). Each story ends with an honest Result line.
[TODO] = needs the user's input. [IMAGE] = screen or diagram to add.
-->

# When the AI stopped being the advantage

Proptifi's first version brought sign-ups but no paying customers. I took on the redesign of who the product was for, not only how it looked. It went live with three tools for three audiences, but the company ran out of funding before it could be marketed or tested.

\`Shipped, not validated\` · 5 min read

[HERO: proptifi/workspace-after]
Caption: Proptifi after the rethink · Work organised around a property, with three tools and a view for the agent's client
Alt text: Proptifi's redesigned workspace for "Maplewood Residence": a sidebar with three tools (Fresh Look, Colors and Textures, Precision+), the Fresh Look upload area, and a Client View button.

---

**Summary**

- **Problem:** About 80 people signed up through paid ads and tried the tools. None subscribed to the paid plan.
- **What shipped:** A refocused product: eight tools cut to three, each aimed at one audience, with a property page for real estate agents as the flagship.
- **What wasn't validated:** Proptifi closed before the new version could be marketed or tested with customers.

**My part**

- I took responsibility for the whole redesign: the product's direction, its audiences, the business case, and the website itself.
- I planned it with the lead engineer. Our first plan kept only one tool; after the founders pushed back, we agreed on three.
- Role: Product Designer

---

## Sign-ups, but no customers

Proptifi redesigned interiors with AI. You uploaded a photo of a room, chose a style, and got a redesigned version, with no prompt writing needed. Six tools were live at launch. By the time of the rethink there were eight: three new tools had been added, and two others, Colours & Textures and Precision Plus, had been merged into one called Furniture Re-style.

After launch, the founders ran paid ads. About 80 people created accounts and tried the tools. None of them subscribed to the paid plan. People were curious enough to try Proptifi, but not convinced enough to pay for it.

## Why better tools weren't enough

Straight after launch, I asked a couple of interior designer friends to test the site and give honest feedback. One thing stood out: they told me most people were already using Google Gemini for similar redesign tasks.

That matched what we were seeing ourselves. General-purpose AI tools were getting better quickly, and sometimes gave better or faster results than ours. Proptifi's main advantage was that users didn't need to write prompts. We doubted that alone was enough for people to pay for a specialist tool when a general one did more.

So the question changed: who has a specific problem that a general AI tool doesn't solve for them? Answering it meant rethinking more than the screens.

## One audience first: real estate agents

Proptifi had been built to serve everyone, so it wasn't essential to anyone.

I chose real estate agents as the main audience. They present many properties to buyers and need each one to look its best. They work with property all the time, so they would need the product again and again. A homeowner, by contrast, redesigns a room rarely.

**Result:** A clear first customer to design for. This was an assumption, based on how agents work; we never tested it with agents.

## From image tool to property page

For agents, a redesigned photo on its own wasn't the product. What they needed was a way to present a property. So I designed a one-page, portfolio-style site for each property, with:

- the property's details and specifications
- the original photos
- AI-redesigned versions of the rooms
- galleries of both
- one link the agent could share with buyers

Fresh Look powered it, because it produced the best results of all our tools. In the agent's workspace, a Client View button opens the page as buyers see it.

[IMAGE: proptifi/property-page-desktop, proptifi/property-page-mobile]
Caption: The property page for agents · Original and redesigned rooms in one shareable page. Figma design; room images are placeholders, not Proptifi results.
Alt text: Proptifi's property page for Maplewood Residence on desktop and mobile: the property's address and details, a Share button, tool filters, and before-and-after sliders for each room with a choice of design styles.

**Result:** The property page went live as the flagship. It was never put in front of agents.

## Eight tools, then one, then three

Our first plan cut almost everything. The founders didn't agree.

Eight tools spread a small team thin. The lead engineer and I wanted to keep only Fresh Look. The goal was paying customers, and eight tools felt like too many apples in one basket.

The founders pushed back hard on cutting that much. We had spent a lot of time building those tools, and they felt more tools would bring more customers.

We settled on a rule instead: a tool could stay only if it solved a specific problem for a specific audience. That meant finding the audience first, and it brought back the two tools we had merged into Furniture Re-style, each with a new job:

- **Colours & Textures**, for paint shops. Their customers can't picture a whole wall from a small colour swatch. The tool had only ever recoloured objects, so I refocused it on walls, the one thing a paint shop's customer needs to see.
- **Precision Plus**, for homeowners. Select one object, such as a sofa, and change its style, to see how a new piece would look in the room.

| Tool | Audience | Their problem |
|---|---|---|
| **Fresh Look** (flagship) | Real estate agents | Presenting many properties so each one looks its best |
| **Colours & Textures**, refocused on walls | Paint shops | Customers can't picture a whole wall from a small swatch |
| **Precision Plus** | Homeowners | Seeing how a new piece, such as a sofa, would look in their room |

[BAND: proptifi/workspace-before, proptifi/workspace-after]
Caption: The same workspace, before and after · Eight tools down to three
Alt text: Two versions of Proptifi's tool workspace side by side. The first sidebar lists eight tools; the second lists three: Fresh Look, Colors and Textures, and Precision+.

[DIAGRAM: tools-to-audiences]
Caption: From eight tools to three · Each one kept for a specific audience
Alt text: A diagram showing eight tools reduced to Fresh Look for real estate agents, Colours & Textures for paint shops, and Precision Plus for homeowners.

**Result:** Three tools instead of eight. It wasn't our original plan, but the compromise made every tool we kept answer one question: who is this for? The engineers could focus on making three tools work well, rather than keeping eight working.

## A second opinion

Proptifi also hired an external startup consultancy to review the product. After working with the team, they independently suggested a similar direction: narrow the audience and reduce the number of tools.

That gave us confidence in the direction. It wasn't proof that it would work: only customers could tell us that.

## What we never got to test

The new version went live, but Proptifi ran out of funding before it could be marketed or tested. These were the riskiest assumptions, and how I'd have tested each one:

| Assumption | How I'd test it | What would show it's right |
|---|---|---|
| Agents would pay for property pages | Build pages for 5–10 agents' current listings in a hands-on pilot, then offer a paid plan | Agents who pay, or commit to paying, after the pilot |
| Buyers would engage with redesigned rooms | Track how agents share the pages | Pages shared per listing, and views per page |
| Paint shops would use the wall tool with customers | Try it in two or three shops | How often each shop uses it again |

The first assumption matters most. If agents wouldn't pay, the rest didn't matter.

## What I learned

- **Interest isn't the same as value.** Eighty sign-ups looked like progress, but none of them paid.
- **Pushback can sharpen a plan.** The founders' resistance to cutting seven tools made us name an audience for every tool we kept.
- **Test the audience before rebuilding.** Next time, I'd talk to a handful of agents before redesigning the site, so the redesign starts from evidence rather than reasoning alone.

---

**Previous:** Why I removed the upload limit instead of raising it ←
**Next:** 40+ mobile screens in one week →
**More stories:** Explore the gallery →
`;export{e as default};
