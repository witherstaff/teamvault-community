import type { Metadata } from 'next'
import './tutorial.css'

import { SITE_URL as APP_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'TeamVault User Guide',
  description: 'Step-by-step guide to using TeamVault: signing in, uploading files, managing permissions, verified downloads, PDF watermarking, and the TeamVault Drive desktop app.',
  alternates: { canonical: `${APP_URL}/tutorial` },
  openGraph: {
    title: 'TeamVault User Guide',
    description: 'How to use TeamVault, from first sign-in to workspace administration.',
    url: `${APP_URL}/tutorial`,
  },
}

// ── Reusable layout pieces ────────────────────────────────────────

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
      <div style={{
        minWidth: 28, height: 28, borderRadius: '50%',
        background: 'var(--accent)', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 700, fontSize: '0.8125rem', marginTop: 2, flexShrink: 0,
      }}>{n}</div>
      <div style={{ fontSize: '0.9375rem', lineHeight: 1.6 }}>{children}</div>
    </div>
  )
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: 'color-mix(in srgb, var(--accent) 8%, transparent)',
      border: '1px solid color-mix(in srgb, var(--accent) 25%, transparent)',
      borderRadius: 8, padding: '0.75rem 1rem',
      fontSize: '0.875rem', lineHeight: 1.6, marginTop: '1rem',
    }}>
      <strong style={{ color: 'var(--accent)' }}>Tip: </strong>{children}
    </div>
  )
}

function Warning({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: 'color-mix(in srgb, var(--warning, #d97706) 8%, transparent)',
      border: '1px solid color-mix(in srgb, var(--warning, #d97706) 25%, transparent)',
      borderRadius: 8, padding: '0.75rem 1rem',
      fontSize: '0.875rem', lineHeight: 1.6, marginTop: '1rem',
    }}>
      <strong style={{ color: 'var(--warning, #d97706)' }}>Note: </strong>{children}
    </div>
  )
}

function UI({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      background: 'color-mix(in srgb, var(--accent) 12%, transparent)',
      border: '1px solid color-mix(in srgb, var(--accent) 30%, transparent)',
      color: 'var(--accent-text)',
      borderRadius: 4, padding: '0.1rem 0.4rem',
      fontSize: '0.8125rem', fontFamily: 'inherit', fontWeight: 600,
    }}>{children}</span>
  )
}

function SectionHeading({ id, icon, title, sub }: { id: string; icon: string; title: string; sub: string }) {
  return (
    <div id={id} style={{ paddingTop: '2rem', marginBottom: '1.5rem', borderTop: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
        <span style={{ fontSize: '1.5rem' }}>{icon}</span>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{title}</h2>
      </div>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem', margin: 0, paddingLeft: '2.25rem' }}>{sub}</p>
    </div>
  )
}

// ── Nav items ─────────────────────────────────────────────────────

const NAV = [
  { id: 'signing-in',          icon: '🔐', label: 'Signing In' },
  { id: 'free-trial',          icon: '🚀', label: 'Starting a Free Trial' },
  { id: 'folders',             icon: '📁', label: 'Creating Folders' },
  { id: 'uploading',           icon: '⬆️',  label: 'Uploading Files' },
  { id: 'viewing',             icon: '👁️',  label: 'Viewing Files Inline' },
  { id: 'downloading',         icon: '⬇️',  label: 'Downloading Files' },
  { id: 'sharing',             icon: '🔗', label: 'Sharing File Links' },
  { id: 'drive',               icon: '💻', label: 'TeamVault Drive App' },
  { id: 'inviting',            icon: '✉️',  label: 'Inviting Users' },
  { id: 'managing-users',      icon: '👥', label: 'Managing Users' },
  { id: 'groups',              icon: '🏷️',  label: 'Group Permissions' },
  { id: 'folder-permissions',  icon: '🔒', label: 'Folder Permissions' },
  { id: 'verified-downloads',  icon: '🛡️',  label: 'Verified Downloads' },
  { id: 'watermarks',          icon: '🔍', label: 'Verifying Watermarks' },
  { id: 'recycle-bin',         icon: '🗑️',  label: 'Recycle Bin' },
  { id: 'version-history',     icon: '🕐', label: 'Version History' },
]

// ── Page ──────────────────────────────────────────────────────────

export default function TutorialPage() {
  return (
    <div className="public-page" style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text-primary)' }}>

      {/* Top bar */}
      <header className="tutorial-header">
        <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
          <img src="/images/teamvault-shield-name.png" alt="TeamVault" style={{ height: 32, width: 'auto' }} />
        </a>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="/" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a>
          <a href="/auth/login?returnTo=/vault" style={{ fontSize: '0.875rem', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Sign In →</a>
        </div>
      </header>

      <div className="tutorial-layout">

        {/* Sidebar */}
        <aside className="tutorial-sidebar">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            Contents
          </div>
          <nav aria-label="Guide contents" className="tutorial-nav">
            {NAV.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="tutorial-nav-link"
              >
                <span style={{ fontSize: '0.875rem' }}>{item.icon}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div style={{ marginTop: '2rem', padding: '0.75rem', background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.35rem' }}>Need help?</div>
            <a href="mailto:support@teamvault.cloud" style={{ fontSize: '0.75rem', color: 'var(--accent)', textDecoration: 'none' }}>
              support@teamvault.cloud
            </a>
          </div>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, minWidth: 0 }}>

          {/* Header */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>TeamVault User Guide</h1>
            <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              How to sign in, work with files, manage people and folders, and send verified downloads.
            </p>
          </div>

          {/* ── Signing In ─────────────────────────────────────── */}
          <SectionHeading id="signing-in" icon="🔐" title="Signing In" sub="TeamVault uses Auth0 for sign-in." />

          <Step n={1}>Go to <a href="https://www.teamvault.cloud" style={{ color: 'var(--accent)' }}>teamvault.cloud</a> and click <UI>Log in</UI>. If your organization hosts its own copy, go to that address and click <UI>Sign in</UI>.</Step>
          <Step n={2}>You will be redirected to the Auth0 login screen. Sign in with your <strong>Google account</strong> or your <strong>email and password</strong>.</Step>
          <Step n={3}>After authenticating, you are automatically redirected back to your vault. If you belong to multiple workspaces, a workspace selection screen appears — click the workspace you want to enter.</Step>

          <Tip>If you were invited by an admin, your account is automatically activated the first time you sign in. You do not need to do anything special.</Tip>
          <Warning>If you see a "No workspaces" screen after signing in, you either haven't started a trial yet or haven't accepted an invitation. Contact your workspace admin to be added.</Warning>

          {/* ── Workspace Setup / Free Trial ─────────────────── */}
          <SectionHeading id="free-trial" icon="🚀" title="Creating a Workspace" sub="On TeamVault Cloud a workspace starts with a 14-day trial. On a self-hosted server you create one directly." />

          <Step n={1}>From the homepage or workspaces screen, sign in with Auth0. If you do not have any workspaces yet, you will be prompted to create one.</Step>
          <Step n={2}>In <strong>Community Edition</strong>, click <UI>Create Your First Workspace</UI>, enter a name, and click <UI>Create Workspace</UI>.</Step>
          <Step n={3}>On <strong>TeamVault Cloud</strong>, click <UI>Start 14-Day Free Trial</UI>. Checkout asks for a card, which is charged when the 14 days end unless you cancel first.</Step>
          <Step n={4}>Once setup completes, you are taken directly into your new vault.</Step>

          <Tip>On TeamVault Cloud, change or cancel your plan under <UI>Admin Panel → Settings → Manage Subscription</UI>. In Community Edition, your server administrator sets the quotas.</Tip>

          {/* ── Folders ────────────────────────────────────────── */}
          <SectionHeading id="folders" icon="📁" title="Creating Folders" sub="Organise your vault with nested folders. Access set on a folder also covers its subfolders." />

          <Step n={1}>Inside your vault, navigate to the location where you want the new folder.</Step>
          <Step n={2}>Click the <UI>+</UI> (New Folder) button in the top-right toolbar.</Step>
          <Step n={3}>Enter a folder name and press <UI>Create</UI>.</Step>
          <Step n={4}>The folder appears immediately in the file list. Click it to navigate inside.</Step>

          <Warning>A folder named <strong>Verified Downloads</strong> is special — only PDF files are allowed inside it, and all downloads from that folder are governed by verified-download rules. See the <a href="#verified-downloads" style={{ color: 'var(--accent)' }}>Verified Downloads</a> section for details.</Warning>

          {/* ── Uploading ──────────────────────────────────────── */}
          <SectionHeading id="uploading" icon="⬆️" title="Uploading Files" sub="Upload individual files or multiple files at once directly from your browser." />

          <Step n={1}>Navigate into the folder you want to upload files into. You cannot upload directly to the vault root — you must be inside a folder.</Step>
          <Step n={2}>Click the <UI>Upload</UI> button in the top-right toolbar.</Step>
          <Step n={3}>Drop files onto the upload area, or click it to browse. You can select several files. Then click <UI>Upload</UI>.</Step>
          <Step n={4}>Each file shows its progress. The window closes by itself when the upload is complete.</Step>

          <Tip>There is a size limit for each upload, set by whoever runs the server. All file types are accepted, except in Verified Downloads folders, which take PDFs only.</Tip>
          <Warning>You must have <strong>Upload</strong> permission for the workspace to see the Upload button. If you only have view access, contact your admin.</Warning>

          {/* ── Viewing ────────────────────────────────────────── */}
          <SectionHeading id="viewing" icon="👁️" title="Viewing Files Inline" sub="Many file types open directly in your browser without downloading." />

          <Step n={1}>In the file list, click the name of any file.</Step>
          <Step n={2}>TeamVault opens the file in a viewer. Supported formats include <strong>PDF</strong>, common <strong>image formats</strong> (PNG, JPG, GIF, WebP), and plain <strong>text files</strong>.</Step>
          <Step n={3}>To close the viewer, press <UI>Escape</UI> or click the <UI>✕</UI> button in the viewer panel.</Step>

          <Tip>PDFs open with the browser's native PDF renderer, including zoom and page navigation controls. For large PDFs, the first render may take a few seconds while the secure download link is generated.</Tip>

          {/* ── Downloading ────────────────────────────────────── */}
          <SectionHeading id="downloading" icon="⬇️" title="Downloading Files" sub="Download any file you have access to. Links expire after 120 seconds for security." />

          <Step n={1}>Find the file in the list. Its actions are on the right side of the row.</Step>
          <Step n={2}>Click the <UI>↓ Download</UI> icon, or click the file to open the inline viewer and then click <UI>Download</UI> in the viewer toolbar.</Step>
          <Step n={3}>TeamVault generates a short-lived secure link and your browser begins the download immediately.</Step>

          <Warning>Download links are valid for <strong>120 seconds</strong> and are personal to your session. Do not share these URLs — they will expire and are not appropriate for sharing with others. Use <a href="#sharing" style={{ color: 'var(--accent)' }}>File Sharing</a> or <a href="#verified-downloads" style={{ color: 'var(--accent)' }}>Verified Downloads</a> instead.</Warning>

          {/* ── Sharing ────────────────────────────────────────── */}
          <SectionHeading id="sharing" icon="🔗" title="Sharing File Links with Team Members" sub="Send a workspace member straight to a file." />

          <Step n={1}>Click the name of a file to open it in the inline viewer panel.</Step>
          <Step n={2}>In the viewer toolbar, click the copy link button. The link to this file is copied to your clipboard.</Step>
          <Step n={3}>Send the link to your team member via Slack, email, or any messaging tool. The recipient must be a member of your workspace and signed in to TeamVault to open it.</Step>

          <Tip>Links open the file directly in the inline viewer. The recipient must have at least <strong>view permission</strong> on the folder the file lives in, otherwise they will see an access denied message.</Tip>
          <Warning>These links are <strong>internal vault links</strong> — they require the recipient to be logged into TeamVault. If you need to share a file with someone outside your workspace or with additional controls, use <a href="#verified-downloads" style={{ color: 'var(--accent)' }}>Verified Downloads</a>.</Warning>

          {/* ── Drive ──────────────────────────────────────────── */}
          <SectionHeading id="drive" icon="💻" title="TeamVault Drive Desktop App" sub="Keep a local folder in sync with a workspace on Windows or Linux." />

          <Step n={1}>Download TeamVault Drive for Windows or Linux from the footer of teamvault.cloud. There is no Mac version; on a Mac, use the browser.</Step>
          <Step n={2}>Open TeamVault Drive. While it runs, it has an icon in the system tray.</Step>
          <Step n={3}>Click <UI>Sign in with TeamVault</UI>. Your browser opens the login screen. Sign in with the same account you use for the web vault.</Step>
          <Step n={4}>TeamVault Drive lists all workspaces you belong to. For each workspace you want to sync, click <UI>Choose Folder</UI> and pick a folder on your computer. Use <UI>Select Folders</UI> to leave some workspace folders out. <strong>Each workspace must sync to a different local folder.</strong></Step>
          <Step n={5}>Click <UI>Sync Now</UI> to sync once. Click <UI>Watch</UI> to sync changes as they happen, or choose an <UI>Auto-sync</UI> interval.</Step>

          <Tip>Each workspace card shows its sync status. Right-click the tray icon to open or quit TeamVault Drive.</Tip>
          <Warning>Files synced through TeamVault Drive are still subject to your workspace's permission rules. If your access to a folder is removed in the web vault, unchanged local copies are removed on the next sync. Files you have edited locally are kept.</Warning>

          {/* ── ADMIN SECTION ──────────────────────────────────── */}
          <div style={{ marginTop: '3rem', marginBottom: '1.5rem', padding: '1rem 1.25rem', background: 'color-mix(in srgb, var(--accent) 6%, transparent)', border: '1px solid color-mix(in srgb, var(--accent) 20%, transparent)', borderRadius: 10 }}>
            <div style={{ fontWeight: 700, fontSize: '0.9375rem', marginBottom: '0.25rem' }}>Admin Features</div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>The following sections cover features only available to workspace administrators. Open them from <UI>Admin Panel</UI> in the sidebar of your vault.</p>
          </div>

          {/* ── Inviting ───────────────────────────────────────── */}
          <SectionHeading id="inviting" icon="✉️" title="Inviting Users" sub="Add team members, clients, or contractors to your workspace by email." />

          <Step n={1}>In your vault, click <UI>Admin Panel</UI> in the left sidebar.</Step>
          <Step n={2}>On the <UI>Users</UI> tab, find the <strong>Invite User</strong> panel.</Step>
          <Step n={3}>Enter the person's email address. Choose their <strong>role</strong>:
            <ul style={{ marginTop: '0.5rem', lineHeight: 2 }}>
              <li><strong>Admin</strong> — full control: can invite users, manage permissions, and access all admin settings.</li>
              <li><strong>User</strong> — can view files and, if you allow it, upload them. Cannot manage the workspace.</li>
            </ul>
          </Step>
          <Step n={4}>Tick <UI>Can upload</UI> if the person should be able to add files.</Step>
          <Step n={5}>Click <UI>Send Invite</UI>. When the person signs in with that email address, they join your workspace.</Step>

          <Tip>People who have not signed in yet are listed on the <UI>Invited</UI> tab. On a self-hosted server without email set up, no message is sent, so give the person the address yourself.</Tip>

          {/* ── Managing Users ─────────────────────────────────── */}
          <SectionHeading id="managing-users" icon="👥" title="Managing Users" sub="Change roles, toggle upload access, and remove or disable users." />

          <div style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Changing a user's role</h3>
            <Step n={1}>In <UI>Admin Panel → Users</UI>, find the person in the list.</Step>
            <Step n={2}>Choose <UI>User</UI> or <UI>Admin</UI> in the <strong>Role</strong> column.</Step>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Toggling upload permission</h3>
            <Step n={1}>Find the user in <UI>Admin Panel → Users</UI>.</Step>
            <Step n={2}>Click <UI>Yes</UI> or <UI>No</UI> in the <strong>Upload</strong> column to switch it. Their role does not change.</Step>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Disabling a user</h3>
            <Step n={1}>Find the user in <UI>Admin Panel → Users</UI>.</Step>
            <Step n={2}>Click the <UI>Disable</UI> button next to their name. This immediately suspends their access while keeping their account record in the workspace.</Step>
            <Step n={3}>To re-enable them later, click <UI>Enable</UI> in the same location.</Step>
          </div>

          <Warning>Disabling a user takes effect on their next request, in the browser and in TeamVault Drive. Files already on their computer are not deleted.</Warning>

          {/* ── Groups ─────────────────────────────────────────── */}
          <SectionHeading id="groups" icon="🏷️" title="Group Permissions" sub="Organise users into groups to manage folder access at scale." />

          <Step n={1}>In <UI>Admin Panel</UI>, go to the <UI>Groups</UI> tab.</Step>
          <Step n={2}>Under <strong>Create Group</strong>, enter a name such as "Engineering" or "Contractors" and create it.</Step>
          <Step n={3}>Click <UI>Members</UI> on the new group, then <UI>+ Add Member</UI> to include people.</Step>
          <Step n={4}>Once your groups are set up, assign them to folders in the <UI>Folder Access</UI> tab (see next section). All members of the group inherit those folder permissions automatically.</Step>

          <Tip>Groups are the recommended way to manage access for teams larger than a few people. Instead of adding individual users to each folder, add the group once and manage membership centrally.</Tip>

          {/* ── Folder Permissions ─────────────────────────────── */}
          <SectionHeading id="folder-permissions" icon="🔒" title="Folder Permissions" sub="Control exactly which users and groups can see each folder. Permissions inherit downward through nested folders." />

          <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--border)', fontSize: '0.875rem', lineHeight: 1.7 }}>
            <strong>How it works:</strong> A folder with no access rules, on itself or on a folder above it, is <em>open to all workspace members</em>. Once you add a person or group to a folder, only the people and groups listed there can see that folder and its subfolders. Other folders are not affected.
          </div>

          <Step n={1}>In <UI>Admin Panel</UI>, go to the <UI>Folder Access</UI> tab.</Step>
          <Step n={2}>Choose the folder you want to restrict from the <strong>Folder</strong> list.</Step>
          <Step n={3}>Click <UI>+ Add User</UI> or <UI>+ Add Group</UI> and pick who should have access.</Step>
          <Step n={4}>Click <UI>Save Access</UI>.</Step>
          <Step n={5}>Anyone who is not listed, or in a listed group, can no longer see this folder or its contents.</Step>
          <Step n={6}>To remove someone, click <UI>✕</UI> next to their name and save again.</Step>

          <Tip>Permissions cascade downward. If you give a group access to a parent folder, it can open every subfolder. Rules on a subfolder can add people but cannot take away access given higher up, so keep restricted folders outside shared ones.</Tip>
          <Warning>Admins always have access to all folders, regardless of permission rules.</Warning>

          {/* ── Verified Downloads ─────────────────────────────── */}
          <SectionHeading id="verified-downloads" icon="🛡️" title="Verified Downloads" sub="Distribute sensitive files with controlled access, download limits, expiry dates, and optional PDF watermarking." />

          <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--border)', fontSize: '0.875rem', lineHeight: 1.7 }}>
            <strong>What is a Verified Download?</strong> A Verified Download is a controlled share link for a PDF file. You define the rules — who can open it, how many times, until when — and TeamVault enforces them. Download attempts are logged with the recipient's email, IP address, and time. Optionally, a personalised cover page is prepended to the PDF identifying the downloader.
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.25rem 0 0.75rem' }}>Creating a Verified Download link</h3>

          <Step n={1}>Place the PDF file inside a folder named <strong>Verified Downloads</strong> (or any sub-folder inside it). Only PDF files are supported for verified downloads.</Step>
          <Step n={2}>Tick the checkbox next to the file, then click <UI>Link Options</UI> above the list.</Step>
          <Step n={3}>In the options panel, configure:
            <ul style={{ marginTop: '0.5rem', lineHeight: 2.1 }}>
              <li><strong>Expiry Duration</strong> — how long the link works, in days, hours and minutes. Leave blank for no expiry.</li>
              <li><strong>Max Downloads</strong> — the total number of successful downloads allowed.</li>
              <li><strong>Allowed Emails</strong> — only these email addresses can open the link. Leave blank to allow any signed-in user.</li>
              <li><strong>Allowed IPs</strong> — restrict access to specific IP addresses. List each address in full; ranges are not supported. Leave blank to allow any IP.</li>
              <li><strong>Watermark downloads</strong> — when enabled, a personalised cover page is automatically prepended to the PDF at download time (see below).</li>
            </ul>
          </Step>
          <Step n={4}>Click <UI>Generate Link</UI>. Copy the link and send it to the recipient by email or any other channel. <strong>The recipient must sign in</strong>, using an allowed email address if you listed any. They do not need to be a member of your workspace.</Step>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.5rem 0 0.75rem' }}>PDF Watermarking</h3>

          <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '1rem' }}>When <UI>Watermark downloads</UI> is on, TeamVault prepends a personalised cover page to the PDF at the moment of download. The original file is never altered. The cover page includes:</p>

          <ul style={{ lineHeight: 2.1, fontSize: '0.9375rem', paddingLeft: '1.5rem' }}>
            <li>The <strong>workspace name</strong>, folder path, and file name</li>
            <li>The <strong>downloader's email address</strong></li>
            <li>The <strong>exact timestamp</strong> and <strong>IP address</strong> of the download</li>
            <li>A unique <strong>session ID</strong> that matches the entry in your log</li>
            <li>A <strong>SHA-256 checksum</strong> of the original file for integrity verification</li>
          </ul>

          <Tip>The cover page is a separate page, so someone with a PDF editor could delete it. The file would then no longer match its recorded checksum, and your log would still list everyone who downloaded a copy.</Tip>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.5rem 0 0.75rem' }}>Revoking a Verified Download</h3>

          <Step n={1}>In the Verified Downloads folder, tick the checkbox next to the file.</Step>
          <Step n={2}>Click <UI>Revoke</UI> above the list. The link stops working. Click <UI>Enable</UI> to turn it back on.</Step>

          {/* ── Verifying Watermarks ───────────────────────────── */}
          <SectionHeading id="watermarks" icon="🔍" title="Verifying Watermarks" sub="Confirm the authenticity of a watermarked PDF and match it to a recorded download." />

          <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '1rem' }}>If a watermarked PDF is shared externally or you receive a document and need to verify its origin, use the <strong>Verify Download</strong> tool.</p>

          <Step n={1}>Go to <a href="https://www.teamvault.cloud/verify" style={{ color: 'var(--accent)' }}>teamvault.cloud/verify</a> or use the verify link in the footer of the homepage. On a self-hosted server, add <UI>/verify</UI> to your address.</Step>
          <Step n={2}>Click <UI>Upload file</UI>, choose the PDF, then click <UI>Verify</UI>. <strong>The file is never uploaded</strong> — your browser computes its SHA-256 checksum locally and only that checksum is sent to TeamVault.</Step>
          <Step n={3}>TeamVault looks up the checksum against all records in the verified download log.</Step>
          <Step n={4}>If a match is found, the file is identical to the copy that was downloaded. The page shows the checksums, session ID and download date.</Step>
          <Step n={5}>If no match is found, either the file was not distributed through TeamVault's verified download system, or the file was altered after download (which invalidates the checksum).</Step>

          <Warning>If the PDF is changed in any way after download, including removing the cover page, its checksum will not match.</Warning>
          <Tip>The full download record — including the recipient's email, IP address, timestamp, and session ID — is only visible to workspace admins in <UI>Admin Panel → Verified Log</UI>. The public verify page only confirms authenticity, not who downloaded the file.</Tip>

          {/* ── Recycle Bin ────────────────────────────────────── */}
          <SectionHeading id="recycle-bin" icon="🗑️" title="Recycle Bin" sub="Recover accidentally deleted files and folders. Items are retained for a period based on your plan before permanent deletion." />

          <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--border)', fontSize: '0.875rem', lineHeight: 1.7 }}>
            <strong>How it works:</strong> When you delete a file or folder in TeamVault, it is <em>soft-deleted</em> — moved to the Recycle Bin rather than immediately destroyed. Items remain recoverable until they either expire (based on your plan's retention period) or are permanently purged by an admin.
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.25rem 0 0.75rem' }}>Accessing the Recycle Bin</h3>

          <Step n={1}>In your vault, click <UI>Recycle Bin</UI> in the left sidebar. This is visible to all workspace admins.</Step>
          <Step n={2}>Deleted items are displayed grouped by when they were deleted: <strong>Today</strong>, <strong>Yesterday</strong>, <strong>This Week</strong>, <strong>This Month</strong>, and <strong>Older</strong>.</Step>
          <Step n={3}>Use the <UI>Search</UI> box to filter by file name, or use the type filter to show only files or only folders.</Step>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.5rem 0 0.75rem' }}>Restoring deleted items</h3>

          <Step n={1}>Find the item you want to restore in the Recycle Bin list. Each row shows the item's original folder path, when it was deleted, and who deleted it.</Step>
          <Step n={2}>Click the <UI>Restore</UI> button on the right side of the row.</Step>
          <Step n={3}>The item is moved back to its original location. If a file with the same name already exists at that location, TeamVault automatically renames the restored file (e.g. <em>report (restored).pdf</em>) to avoid overwriting it.</Step>

          <Tip>When you restore a folder, all the files inside it are restored at the same time. The entire sub-tree is recovered in one operation.</Tip>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.5rem 0 0.75rem' }}>Permanently deleting (purging) items</h3>

          <Step n={1}>To free up storage space immediately, click the <UI>Delete</UI> (purge) button next to an item in the Recycle Bin. This permanently removes the file from cloud storage and cannot be undone.</Step>

          <Warning>Purged files are <strong>permanently destroyed</strong> from cloud storage — they cannot be recovered after this action. All version history for a purged file is also removed.</Warning>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.5rem 0 0.75rem' }}>Retention periods by plan</h3>

          <div role="region" aria-label="Retention periods by plan" tabIndex={0} style={{ overflowX: 'auto', marginBottom: '1rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ textAlign: 'left', padding: '0.5rem 0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Plan</th>
                  <th style={{ textAlign: 'left', padding: '0.5rem 0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>Retention Period</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.5rem 0.75rem' }}>Team</td>
                  <td style={{ padding: '0.5rem 0.75rem' }}>30 days</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.5rem 0.75rem' }}>Pro</td>
                  <td style={{ padding: '0.5rem 0.75rem' }}>90 days</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.5rem 0.75rem' }}>Business</td>
                  <td style={{ padding: '0.5rem 0.75rem' }}>365 days</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.5rem 0.75rem' }}>Enterprise</td>
                  <td style={{ padding: '0.5rem 0.75rem' }}>No expiry</td>
                </tr>
              </tbody>
            </table>
          </div>

          <Tip>Items approaching their expiry date are highlighted with a warning indicator in the Recycle Bin. Restore them before the deadline if you need to keep them.</Tip>

          {/* ── Version History ─────────────────────────────────── */}
          <SectionHeading id="version-history" icon="🕐" title="Version History" sub="View and restore previous versions of any file. Every upload to an existing file automatically creates a new version." />

          <div style={{ marginBottom: '1rem', padding: '1rem', background: 'var(--surface)', borderRadius: 8, border: '1px solid var(--border)', fontSize: '0.875rem', lineHeight: 1.7 }}>
            <strong>How versioning works:</strong> When a file is uploaded with the same name as an existing file in the same folder, TeamVault preserves the previous copy as a version rather than overwriting it. You can view the full history of any file, compare versions by size and checksum, and roll back to any previous version at any time.
          </div>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.25rem 0 0.75rem' }}>Viewing version history</h3>

          <Step n={1}>There are two ways to open a file's version history:
            <ul style={{ marginTop: '0.5rem', lineHeight: 2 }}>
              <li>In the file list, hover over the file, click the <UI>⋯</UI> (More Options) menu, and select <UI>Version History</UI>.</li>
              <li>In the Recycle Bin, click the <UI>History</UI> button next to a deleted file.</li>
            </ul>
          </Step>
          <Step n={2}>A panel slides in from the right showing all versions of the file. The <strong>current version</strong> is highlighted at the top. Each previous version shows:
            <ul style={{ marginTop: '0.5rem', lineHeight: 2 }}>
              <li>The <strong>version number</strong> (e.g. v3, v2, v1)</li>
              <li>The <strong>file size</strong> at that version</li>
              <li>The <strong>name and email</strong> of the user who uploaded it</li>
              <li>The <strong>upload timestamp</strong></li>
              <li>The first 16 characters of the <strong>SHA-256 checksum</strong></li>
            </ul>
          </Step>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.5rem 0 0.75rem' }}>Restoring a previous version</h3>

          <Step n={1}>In the Version History panel, find the version you want to restore.</Step>
          <Step n={2}>Click <UI>Restore this version</UI>. The selected version becomes the new current version of the file. The previous current version is saved as a version entry, so nothing is permanently lost by a restore.</Step>
          <Step n={3}>The file list updates immediately to reflect the restored content. Anyone who downloads the file will now receive the restored version.</Step>

          <Tip>Restoring a version does <strong>not</strong> delete any other versions. The full history is always preserved until you manually delete individual versions or the file is purged from the Recycle Bin.</Tip>

          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '1.5rem 0 0.75rem' }}>Deleting a specific version</h3>

          <Step n={1}>In the Version History panel, click the <UI>Delete</UI> button next to the version you want to remove.</Step>
          <Step n={2}>The version is permanently deleted and its storage is freed. The remaining versions and the current file are unaffected.</Step>

          <Warning>Deleting an individual version is <strong>permanent and irreversible</strong>. Only delete old versions when you are certain you no longer need them, such as when cleaning up large superseded files to reclaim storage.</Warning>
          <Tip>The SHA-256 checksum shown on each version can be used to independently verify that a downloaded copy of the file is byte-for-byte identical to what is stored in TeamVault.</Tip>

          {/* Footer */}
          <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <span>&copy; {new Date().getFullYear()} TeamVault</span>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a>
              <a href="/auth/login?returnTo=/vault" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Sign In</a>
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}
