const e=`<!--
Draft 2 · Proptifi case study 1 of 3 (Curator's pick)
Status tag: Shipped with engineering · Read time: 6 min
Overlay card one-liner: Argued to remove the file-size limit users met before seeing the product
Structure: decision stories (title, hook, before, decision, after, result). Each story ends with an honest Result line.
[TODO] = needs the user's input. [IMAGE] = screen or diagram to add.
-->

# Why I removed the upload limit instead of raising it

Every Proptifi tool began with a photo upload, and the first thing users read was a size limit. When the founders were hesitant, I argued that users should never have to meet it, and proposed extending the engineers' compression so the limit could disappear.

\`Shipped with engineering\` · \`Curator's pick\` · 6 min read

[HERO: proptifi/mobile-fresh-look-upload]
Caption: Upload screen at launch · No size limit; only the supported formats
Alt text: Proptifi's mobile upload screen for the Fresh Look tool, with a Choose File button and the line "Supported formats: JPG, PNG".

---

**Summary**

- **Problem:** The upload screen asked users to keep photos under a size limit that ordinary phone photos often exceeded.
- **What shipped:** Compression that handles a photo of any size in the background. The upload screen no longer mentions a limit.
- **What wasn't measured:** Proptifi had no analytics at this stage, so the effect on completed uploads wasn't tracked.

**My part**

- I argued for removing the limit when the founders were hesitant, and proposed how: extend the existing compression to photos of any size.
- The developer wrote the compression logic.
- Role: Product Designer

---

## Every tool starts with a photo

Proptifi was an AI tool for redesigning interiors. You uploaded a photo of a room, chose a style, and got a redesigned version back, with no prompt writing needed.

Almost every tool followed the same three steps: upload, choose, generate. The one exception, text-to-image, started from a written prompt instead. So the upload step was the way into nearly the whole product. If a photo didn't get through, nothing else could happen.

[DIAGRAM: upload-steps]
Caption: The three steps behind every tool · Upload was the one step nearly every tool shared
Alt text: A three-step flow: upload a photo, choose a style or objects, generate the result. The upload step is highlighted.

Proptifi was an early-stage startup with limited computing power. To keep results fast, the AI tools needed images under 1 MB, and the upload screen told users so: "(Max size: 1MB)". The limit made sense on the engineering side. On the user's side, it was a task: check the file size, and if the photo was too big, find a way to shrink it before trying again.

[IMAGE: proptifi/upload-1mb]
Caption: Upload screen in early access · The first thing users read was a limit
Alt text: The upload screen showing "Supported formats: JPG, PNG (Max size: 1MB)".

## One stuck user was enough to act on

The first professional to use Proptifi the way it was meant to be used was stopped at step one.

Before launch, the team offered free early access to professionals from the interior design and architecture community, through mutual contacts, in exchange for honest feedback. It wasn't a formal usability study. We didn't run one; early users' feedback was the evidence we had.

One interior designer tested the tools the way she would at work: photographing rooms on her phone and uploading them. She hit the size limit almost straight away. Her feedback was that the limit got in the way before she could judge anything else about the product.

One person's report isn't proof of a pattern. But she was motivated, she was in our target audience, and she was stopped at the very first step. I didn't think we should wait for more reports.

The founders were hesitant. Their view was that the screen already told users to reduce the size, so people could compress their photos before uploading. My view was that if users felt stuck at the very first step, they would leave before they had even tried the product.

Once the engineers had built a compression step, which shrank uploads to under 1 MB in the background, the founders were more open to change. The limit on the screen was raised to 3 MB.

[IMAGE: proptifi/upload-3mb]
Caption: Upload screen after the first fix · A higher limit, but still a limit
Alt text: The upload screen showing "Supported formats: JPG, PNG (Max size: 3MB)".

**Result:** A real improvement, but users still had a limit to meet. I checked the photos on my own iPhone and Android phone: on average they were 10–12 MB each. Against a 3 MB limit, an ordinary phone photo would still be turned away. The problem was smaller, not gone.

## Remove the limit, don't raise it

The compression was already taking 3 MB photos down to under 1 MB. The only thing stopping it at 3 MB was a line of text on the screen.

My reasoning was simple. If the system could compress any photo to under 1 MB, users never needed to know the limit existed. The constraint belonged to the system, so the system should deal with it.

I proposed extending the compression so that, for each upload, it worked out how much the photo needed to shrink to get under 1 MB, and applied that automatically, whether the photo was 3 MB or much larger. I held to that instead of settling for a higher number.

The developer wrote the compression logic. Because it extended something the engineers had already built, it needed no new infrastructure.

[DIAGRAM: compression-flow]
Caption: How the extended compression worked · The same step, now sized to each photo
Alt text: A diagram: a photo of any size goes through a step that calculates the compression needed, comes out under 1 MB, and goes to the AI tool.

The upload screen kept the same layout and heading. Only one line changed: it now lists the supported formats, JPG and PNG, and nothing else. There's no size to check and nothing to troubleshoot.

[BAND: proptifi/upload-1mb, proptifi/upload-3mb, proptifi/upload-no-limit]
Caption: Three versions of the same screen · The limit moved, then disappeared
Alt text: Three versions of the upload screen. The first says "Max size: 1MB", the second "Max size: 3MB", and the third shows only the supported formats.

**Result:** It shipped before launch. Its effect on completed uploads wasn't measured, because Proptifi had no analytics at this stage. With tracking in place, I'd have measured:

| Measure | What it shows |
|---|---|
| Upload success rate | The share of upload attempts that go through |
| Upload errors shown | How often users hit a problem at the first step |
| First result reached | The share of new accounts that get to a generated redesign |
| Time to first result | How long it takes from arriving to seeing a redesign |

Alongside the numbers, I'd ask early-access users like the interior designer to try the new upload with their own phone photos.

## What I'd do next: talk about photo quality, not file size

Compressing on the server means a large photo still uploads in full before it's shrunk. In practice, uploads weren't slow, and compression didn't noticeably affect the results.

What did affect results was very pixelated photos, which produced poor redesigns. Looking back, the thing worth telling users about was never file size; it was photo quality. Next, I'd explore gentle guidance at the upload step, such as flagging a low-resolution photo before it's processed.

---

A limit that lives in the system shouldn't become a task for the user.

---

**Next:** When the AI stopped being the advantage →
**More stories:** Explore the gallery →
`;export{e as default};
