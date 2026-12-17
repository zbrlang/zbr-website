import Legal from "@/components/home/Legal";

export default function TosContent() {
  return (
    <Legal title="Terms of Service" word="TERMS" updated="December 18, 2026">
          <section data-rise>
            <h2>
              1. Description of Service
            </h2>
            <p>
              ZBR is a scripting engine and Discord bot framework that allows
              users to create custom automation and functionality using a
              specialized scripting language. The service includes the bot, its
              runtime environment, and associated command-loading capabilities.
            </p>
          </section>

          <section data-rise>
            <h2>
              2. Bot Permissions and Usage
            </h2>
            <p>
              By inviting ZBR to your server, you acknowledge and grant the bot
              permissions to:
            </p>
            <ul>
              <li>
                <strong>Read and Send Messages</strong>: Necessary for trigger
                detection and response.
              </li>
              <li>
                <strong>Moderate Members</strong>: Including kicking, banning,
                and timing out users (via Zkick, Zban, Ztimeout).
              </li>
              <li>
                <strong>Manage Roles</strong>: Creating, deleting, and assigning
                roles (via ZcreateRole, ZroleGrant).
              </li>
              <li>
                <strong>Manage Channels</strong>: Creating and modifying
                channels (via ZcreateChannel, ZmodifyChannel).
              </li>
              <li>
                <strong>Manage Server</strong>: Server-wide modifications
                including lockdown, welcome screen, and server settings (via
                ZserverModify, ZserverLockdown, ZeditWelcomeScreen).
              </li>
              <li>
                <strong>Manage Automod</strong>: Creating, editing, and deleting
                automod rules (via ZautomodRuleCreate, ZautomodRuleEdit,
                ZautomodRuleDelete).
              </li>
              <li>
                <strong>Manage Webhooks</strong>: Creating and deleting webhooks
                for advanced notifications.
              </li>
              <li>
                <strong>Manage Voice</strong>: Controlling stage channel voice
                states, including suppressing and allowing speakers (via
                ZvoiceSuppress, ZvoiceRequestToSpeak).
              </li>
              <li>
                <strong>Manage Soundboard</strong>: Uploading, editing, and
                deleting soundboard sounds (via ZsoundboardCreate,
                ZsoundboardEdit, ZsoundboardDelete).
              </li>
              <li>
                <strong>Manage Polls</strong>: Creating and ending polls (via
                ZpollCreate, ZpollEnd).
              </li>
              <li>
                <strong>Manage Events</strong>: Creating, editing and ending
                scheduled events (via ZcreateEvent, ZeditEvent,
                ZeventUpdateStatus).
              </li>
              <li>
                <strong>Manage Onboarding</strong>: Changing the onboarding
                mode and whether it is enabled (via ZonboardingSetMode,
                ZonboardingSetEnabled).
              </li>
              <li>
                <strong>Run Scheduled Tasks</strong>: Running scripts on a
                timer without a user message, and sending messages to the
                chosen channel (via ZscheduleCron, ZscheduleEvery,
                ZscheduleOnce).
              </li>
              <li>
                <strong>Interact with Components</strong>: Handling buttons,
                select menus, and modals, including Components V2 messages
                (via ZmessageV2, ZsendV2, ZeditV2).
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              3. User Conduct
            </h2>
            <p>
              You agree not to use ZBR for:
            </p>
            <ul>
              <li>
                Any illegal activities or to violate any local, state, or
                international laws.
              </li>
              <li>Spamming, harassment, or spreading malicious software.</li>
              <li>
                Bypassing Discord&apos;s own Terms of Service or Developer
                Policy.
              </li>
              <li>
                Making excessive or abusive external HTTP requests using our
                scripting functions.
              </li>
              <li>
                Creating automod rules that discriminate against protected
                groups or violate Discord&apos;s community guidelines.
              </li>
              <li>
                Uploading prohibited content via sticker or soundboard
                functions.
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              4. Scripting Responsibilities
            </h2>
            <p>
              As ZBR is a scripting engine, the functionality of the bot is
              determined by the scripts provided by the user/admin. We are not
              responsible for:
            </p>
            <ul>
              <li>
                The content or consequences of scripts executed by the engine.
              </li>
              <li>
                Data loss or server damage resulting from poorly written or
                malicious scripts.
              </li>
              <li>Unexpected bot behavior due to script logic.</li>
              <li>
                The content of files uploaded via sticker or soundboard
                functions.
              </li>
              <li>
                The configuration or enforcement of automod rules created
                through the engine.
              </li>
              <li>
                Scheduled tasks that keep running, send messages or change the
                server while nobody is watching. Cancel schedules you no longer
                need with ZscheduleCancel.
              </li>
              <li>
                The accuracy or content of text produced by the AI functions.
              </li>
            </ul>
          </section>

          <section data-rise>
            <h2>
              5. External Communications
            </h2>
            <p>
              ZBR scripts have the capability to make external HTTP requests
              (ZhttpGet, ZhttpPost, etc.). The engine includes built-in SSRF
              protection that blocks requests to private, reserved, or
              known-dangerous IP addresses. You remain responsible for ensuring
              that your requests comply with the terms of the receiving services
              and do not transmit sensitive data insecurely.
            </p>
            <p>
              The AI functions (Zai, ZaiClassify, ZimageAnalyze and related
              functions) send your input to Google&apos;s Gemini API using an
              API key you provide. You are responsible for that key, its costs
              and for following Google&apos;s terms.
            </p>
          </section>

          <section data-rise>
            <h2>
              6. Limitation of Liability
            </h2>
            <p>
              ZBR is provided &quot;as is&quot; and &quot;as available&quot;
              without any warranties. In no event shall the developers be liable
              for any damages arising out of the use or inability to use the
              service.
            </p>
          </section>

          <section data-rise>
            <h2>
              7. Termination
            </h2>
            <p>
              We reserve the right to terminate access to the service for any
              user or server that violates these terms or Discord&apos;s
              policies.
            </p>
          </section>

          <section data-rise>
            <h2>
              8. Changes to Terms
            </h2>
            <p>
              We may update these terms from time to time. Continued use of the
              service after changes constitutes acceptance of the new terms.
            </p>
          </section>
    </Legal>
  );
}
