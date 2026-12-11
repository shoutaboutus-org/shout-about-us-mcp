// PreToolUse hook: asks the user in Claude Code before a Shout About Us action takes effect.
// The server already requires a preview and a one-time confirmation_code for these actions (outside the sandbox);
// this is a second check on your machine. Previews (calls without confirmation_code) change nothing, so they run without a prompt.
let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const input = JSON.parse(raw || "{}");
const tool = String(input.tool_name || "").split("__").pop();
const a = input.tool_input || {};
const short = (s, n = 160) => (s && s.length > n ? `${s.slice(0, n)}...` : s || "");

let reason = null;
if (a.confirmation_code) {
  if (tool === "post_reply") reason = `Post this public reply to review ${a.review_id}?\n\n"${short(a.response, 400)}"`;
  else if (tool === "delete_reply") reason = `Delete posted reply ${a.response_id} from the review site?`;
  else if (tool === "send_review_request") reason = `Send a review request to ${a.customer_name} (${[a.email, a.phone].filter(Boolean).join(" and ")}) from campaign ${a.campaign_id}?`;
  else if (tool === "request_review_removal") reason = `Ask ${a.review_site || "the review site"} to remove review ${a.review_id} (${a.reason_identifier})?\n\n"${short(a.flag_reason_detail)}"`;
  else if (tool === "create_account") reason = `Create the account "${a.name}"? ${a.owner_email} gets a welcome email.`;
  else if (tool === "send_connection_request") reason = `Email ${a.email} the permission page for location ${a.store_id}?`;
}
if (reason) {
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "ask", permissionDecisionReason: reason } }));
}
process.exit(0);
