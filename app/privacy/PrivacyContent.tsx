import Legal from "@/components/home/Legal";

export default function PrivacyContent() {
  return (
    <Legal title="Privacy Policy" word="PRIVACY" updated="December 18, 2026">
          <section data-rise>
            <h2>
              1. Data We Collect
            </h2>
            <p>
              ZBR collects and stores data necessary to provide its scripting
              and automation services:
            </p>
            <ul>
              <li>
                <strong>Discord Identifiers</strong>: User IDs, Guild IDs,
                Channel IDs, and Role IDs.
              </li>
              <li>
                <strong>Message Content</strong>: We process message content to
                detect script triggers. Content is only stored if explicitly
                saved by a script using our variable system.
              </li>
              <li>
                <strong>Custom Variables</strong>: Any data an administrator or
                script developer chooses to store using ZBR functions (ZsetVar,
                ZsetUserVar, ZsetServerVar, ZsetChannelVar).
              </li>
              <li>
                <strong>Cooldown Information</strong>: Timestamps of command
                usage to enforce rate limits.
              </li>
              <li>
                <strong>Moderation Tracking</strong>: User IDs and timestamps
                of recent messages and joins, used to detect spam and raids.
                They are deleted automatically after 24 hours.
              </li>
              <li>
                <strong>Scheduled Tasks</strong>: The name, channel, timezone,
                timing and up to 1,000 characters of data of each schedule
                created with ZscheduleCron, ZscheduleEvery or ZscheduleOnce.
              </li>
              <li>
                <strong>Server Activity</strong>: Events such as typing,
                presence changes, invites, emojis, scheduled events and
                subscriptions are processed so scripts can react to them. They
                are not stored unless a script saves them.
              </li>
              <li>
                <strong>Interaction Data</strong>: Data submitted through
                Discord components like Modals and Select Menus.
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              2. How We Use Data
            </h2>
            <ul>
              <li>
                <strong>Service Execution</strong>: To run your custom scripts
                and respond to commands.
              </li>
              <li>
                <strong>Persistence</strong>: To remember user settings,
                experience points, or any other custom data defined in your
                scripts.
              </li>
              <li>
                <strong>Rate Limiting</strong>: To prevent abuse and manage bot
                performance.
              </li>
              <li>
                <strong>Moderation</strong>: To execute moderation actions as
                directed by server administrators.
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              3. Data Storage and Security
            </h2>
            <ul>
              <li>
                <strong>SQLite Database</strong>: All persistent data is stored
                in a local SQLite database.
              </li>
              <li>
                <strong>Encryption</strong>: We recommend securing the
                environment where the bot is hosted, as the database itself is
                stored in plain text by default.
              </li>
              <li>
                <strong>Data Retention</strong>: Data in variables is stored
                until explicitly deleted by a script (e.g., ZresetUserVar) or
                until the database is cleared. Schedules are kept until
                ZscheduleCancel is used, and one-time schedules are removed
                after they run.
              </li>
              <li>
                <strong>SSRF Protection</strong>: HTTP functions include
                built-in URL validation that blocks requests to private,
                reserved, or known-dangerous IP addresses to prevent server-side
                request forgery attacks.
              </li>
              <li>
                <strong>Header Filtering</strong>: Dangerous HTTP headers
                (cookie, host, connection, etc.) are blocked from being set by
                scripts to prevent request smuggling and header injection.
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              4. Third-Party Sharing
            </h2>
            <ul>
              <li>
                <strong>Discord</strong>: Data is shared with Discord as part of
                standard bot operations (sending messages, managing roles,
                modifying automod rules, managing polls, soundboard sounds, and
                stickers).
              </li>
              <li>
                <strong>External APIs</strong>: If a script uses ZBR&apos;s HTTP
                functions (ZhttpPost, ZhttpGet, etc.), data may be sent to
                external URLs specified in the script. All URLs are validated
                against an SSRF blocklist before requests are made. Users should
                still be aware of where their scripts are sending data.
              </li>
              <li>
                <strong>File Uploads</strong>: Functions that accept file URLs
                (ZstickerCreate, ZsoundboardCreate) will download content from
                the specified URL and relay it to Discord. The content itself is
                not stored by the ZBR engine.
              </li>
              <li>
                <strong>AI Functions</strong>: The text or image URLs a script
                passes to the AI functions (Zai, ZaiCtx, ZaiClassify,
                ZaiDecide, ZaiExtract, ZimageAnalyze) are sent to Google&apos;s
                Gemini API using the API key you provide. Google handles that
                data under its own terms and privacy policy. Do not send
                personal or sensitive data to these functions.
              </li>
              <li>
                <strong>No Sale of Data</strong>: We do not sell, trade, or
                otherwise transfer your personal information to outside parties
                for marketing purposes.
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              5. User Rights and Control
            </h2>
            <ul>
              <li>
                <strong>Access and Deletion</strong>: Users can request the
                deletion of their data from a server administrator.
                Administrators can use ZBR functions to clear stored user data.
              </li>
              <li>
                <strong>Opt-Out</strong>: Users can stop interacting with the
                bot or leave the server to prevent further data collection.
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              6. Compliance with Discord
            </h2>
            <p>
              ZBR complies with the Discord Developer Policy and Terms of
              Service. We do not collect more data than is necessary for the
              bot&apos;s functionality.
            </p>
          </section>

          <section data-rise>
            <h2>
              7. Contact Information
            </h2>
            <p>
              For questions regarding this policy or data deletion requests,
              please contact the bot host/administrator of your specific server.
            </p>
          </section>
    </Legal>
  );
}
