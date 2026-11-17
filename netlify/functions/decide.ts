import type { Handler } from "@netlify/functions";
import { GHL_API, GHL_VERSION, addTags, getTags } from "./_ghl";

/*
  Approve or decline an application from the notification email.

  Sean reads applications on his phone. Before this, acting on one meant opening
  GHL, searching the contact, finding the tags box and typing. That friction is
  why applications sit for days, and a gate nobody has time to operate is worse
  than no gate.

  Now the email carries three links. Tap one, confirm, done.

  Why a confirmation page rather than a single tap:
  Gmail, Outlook and every corporate scanner fetch the links in an email before
  a human sees it. A GET that changes state would fire on its own, so every
  applicant would arrive pre-invited by a robot. The link therefore only RENDERS
  a page, and the tag is applied by the POST that page's button makes. Scanners
  do not submit forms.

  Security is a shared secret in the URL. The link lives in one inbox and the
  worst case is a mis-tagged contact, not money moving, so this is proportionate.
  Without DECIDE_SECRET set the endpoint refuses everything.
*/

const ACTIONS: Record<string, { tag: string; label: string; done: string }> = {
  /*
    Tagging `invited` fires the workflow that sends them the invitation, with
    their lock-in link in it. Verified 3 Sep: the tag landed at 02:37:39 and the
    email went outbound at 02:37:40.

    This used to say "Send them the invitation with their link", which was left
    over from before that workflow existed. It read as an instruction, so the
    button looked like it had done nothing but write a tag and hand the job
    back. A screen that asks for work already done is worse than a silent one.
  */
  invite: {
    tag: "invited",
    label: "Invite",
    done: "Invited. The invitation is on its way to them, with their link in it.",
  },
  decline: {
    tag: "declined",
    label: "Decline",
    done: "Declined. Send them the decline email with the reason that applies.",
  },
  concierge: {
    tag: "concierge",
    label: "Send to Concierge",
    done: "Marked concierge. This is the one worth a conversation rather than an email.",
  },
  /*
    The day after a Brand Day, from the Slack nudge. Tagging `install-invited`
    is what fires the 90 Day Install Invite workflow, so this one button both
    records the decision and sends the invitation.

    Deliberately not automatic. Whether someone is right for the 90 days is a
    judgement made in the room, and an invitation that arrives without it is
    just billing on autopilot.
  */
  /*
    The Concierge upsell after a Brand Day (Sean, 2026-10-15). Its own tag,
    never `concierge`: that one belongs to the application intake above and
    means something else. A GHL workflow on `concierge-invited` sends the email;
    until it exists, the done page hands Sean the link to send by hand.
  */
  "concierge-invite": {
    tag: "concierge-invited",
    label: "Send the Concierge link",
    done: "Tagged concierge-invited.",
  },
  "install-invite": {
    tag: "install-invited",
    label: "Send the 90 Day link",
    done: "Invited. The 90 Day Install email is on its way to them.",
  },

  /*
    Did their assets actually go out.

    Six named deliverables are promised within 48 hours of a Brand Day, and
    nothing anywhere knew whether that happened. Not late, not missing:
    unknown. A client who has already paid $5,000 could be waiting a fortnight
    and the first anyone would hear is them asking.

    Deliberately a person answering rather than a system inferring. The assets
    go out however they go out, by email, by Drive link, by hand, so there is
    nothing to detect. What can be done is ask, every time, and keep asking.
  */
  "assets-sent": {
    tag: "assets-delivered",
    label: "Yes, sent",
    done: "Recorded. Nothing will ask about this client again.",
  },
  "assets-not-yet": {
    tag: "assets-late",
    label: "Not yet",
    done: "Recorded as outstanding. You will be asked again tomorrow.",
  },
};

const page = (title: string, body: string, tone: "ask" | "ok" | "bad") => `<!doctype html>
<html><head><meta charset="utf8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><style>
  :root{color-scheme:dark}
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
       background:#0A0B0D;color:#EAECEF;font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;padding:24px}
  .card{max-width:420px;width:100%;background:#121419;border:1px solid #242830;border-radius:16px;padding:32px}
  h1{font-size:22px;letter-spacing:-.02em;margin:0 0 12px;color:${tone === "bad" ? "#F0616D" : tone === "ok" ? "#34D399" : "#EAECEF"}}
  p{margin:0 0 20px;color:#A4AAB4;font-size:15px}
  b{color:#EAECEF}
  button{width:100%;padding:14px;border-radius:999px;border:0;background:#EAECEF;color:#0A0B0D;
         font-size:15px;font-weight:600;cursor:pointer;font-family:inherit}
  button:hover{background:#fff}
  .sub{font-size:13px;color:#6E757F;margin:16px 0 0;text-align:center}
</style></head><body><div class="card">${body}</div></body></html>`;

const handler: Handler = async (event) => {
  const secret = process.env.DECIDE_SECRET;
  const token = process.env.GHL_TOKEN;

  const html = (b: string, code = 200) => ({
    statusCode: code,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
    body: b,
  });

  if (!secret || !token) {
    console.error("decide: DECIDE_SECRET or GHL_TOKEN not set.");
    return html(page("Not configured", "<h1>Not set up yet</h1><p>This link needs configuring before it works.</p>", "bad"), 200);
  }

  const q = event.queryStringParameters || {};
  const contactId = q.c || "";
  const action = ACTIONS[q.do || ""];

  if (q.k !== secret) {
    console.error("decide: bad or missing secret for contact", contactId);
    return html(page("Not allowed", "<h1>Link not valid</h1><p>This link is missing its code, or it has been changed.</p>", "bad"), 403);
  }
  if (!contactId || !action) {
    return html(page("Not valid", "<h1>Link not valid</h1><p>Missing the contact or the action.</p>", "bad"), 400);
  }

  // Read the contact so the confirmation names a person rather than an id.
  let who = "this applicant";
  try {
    const res = await fetch(`${GHL_API}/contacts/${encodeURIComponent(contactId)}`, {
      headers: { Authorization: `Bearer ${token}`, Version: GHL_VERSION, Accept: "application/json" },
    });
    if (res.ok) {
      const c = (await res.json())?.contact;
      who = [c?.firstName, c?.lastName].filter(Boolean).join(" ") || c?.email || who;
    }
  } catch {
    // Naming them is a nicety. The action still works without it.
  }

  /*
    GET renders, then fires the action itself.

    It used to render a question with a button, and the button was the only way
    through. That button stopped working, in one browser, with no error: the page
    appeared, the press did nothing, and the tag never landed. Nothing on this
    side had changed. The link, the secret and the endpoint were byte for byte
    what they were when it last worked, and a POST from anywhere else still went
    through. Something local was swallowing the form submission.

    A gate that depends on one browser honouring one form submit is too narrow.
    So the page now makes the request itself and the button becomes the fallback
    rather than the only door.

    An email scanner is still harmless, for a better reason than before. The
    state change is still a POST, and scanners fetch URLs rather than running
    JavaScript. The form stays inside <noscript> so a browser with JavaScript
    off keeps a way through.
  */
  if (event.httpMethod !== "POST") {
    return html(
      page(
        `${action.label}?`,
        `<h1 id="t">${action.label} ${who}</h1>
         <p id="m">Applying the <b>${action.tag}</b> tag in GoHighLevel.</p>
         <noscript>
           <p>JavaScript is off in this browser, so press this instead.</p>
           <form method="POST"><button type="submit">${action.label}</button></form>
         </noscript>
         <script>
           fetch(location.href, { method: "POST", credentials: "same-origin" })
             .then(function (r) { return r.text(); })
             .then(function (t) { document.open(); document.write(t); document.close(); })
             .catch(function () {
               document.getElementById("t").textContent = "Could not reach the server";
               document.getElementById("m").textContent = "Refresh this page to try again.";
             });
         </script>`,
        "ask"
      )
    );
  }

  /*
    GHL fires a workflow when a tag is ADDED, and adding one that is already
    there is a silent no-op. So a contact who has been invited before gets
    tagged, gets a page saying "Invited", and gets no email. Sean hit exactly
    this: the link worked, the tag was written, nothing sent.

    If the tag is already present it is removed first so the add is a real
    transition. Safe here in a way it is not in the request path: this is one
    person deliberately pressing a button, one contact at a time.

    The risk that remains is the add failing after the delete, which would strip
    a tag every filter depends on. So that case is reported loudly rather than
    dressed up as success.
  */
  const before = await getTags(token, contactId);
  const had = before.includes(action.tag);

  if (had) {
    await fetch(`${GHL_API}/contacts/${encodeURIComponent(contactId)}/tags`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}`, Version: GHL_VERSION, "Content-Type": "application/json" },
      body: JSON.stringify({ tags: [action.tag] }),
    }).catch(() => {
      /* Still there. The add below is then a no-op, which is the old behaviour
         rather than a new failure. */
    });
  }

  const ok = await addTags(token, contactId, [action.tag]);

  if (!ok && had) {
    console.error("decide: removed", action.tag, "and FAILED to re-add it:", contactId);
    return html(
      page(
        "Needs fixing by hand",
        `<h1>Tag not restored</h1>
         <p>GoHighLevel accepted the removal of <b>${action.tag}</b> and refused to put it back.
         Open ${who} and add it manually, or they will be missing from your filters.</p>`,
        "bad"
      )
    );
  }

  console.log("decide:", action.tag, contactId, ok ? (had ? "re-fired" : "applied") : "FAILED");

  return html(
    ok
      ? page(
          "Done",
          `<h1>${action.label}d</h1><p>${action.done}</p>${
            action.tag === "concierge-invited"
              ? `<p>Their link, if the GHL email is not set up yet:<br><b>https://authorityengine.com.au/concierge?c=${encodeURIComponent(contactId)}</b></p>`
              : ""
          }<p class="sub">${who}</p>`,
          "ok"
        )
      : page("Failed", `<h1>Did not save</h1><p>GoHighLevel refused the tag. Open the contact and add <b>${action.tag}</b> by hand.</p>`, "bad")
  );
};

export { handler };
