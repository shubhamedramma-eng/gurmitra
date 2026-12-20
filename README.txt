GurMitra 3.0 – Shared cloud + offline-ready build
Mukund Organic Gul Karkhana, Mendha

WHAT THIS BUILD DOES
- Firebase Email/Password sign-in for the four registered accounts.
- Shared Firestore collections: farmers, bills, payments, production, sales, expenses.
- All signed-in users can read shared records and create new records.
- Only the Owner UID can update/delete existing cloud records.
- Firestore web offline persistence is enabled where the browser supports it. Offline writes are queued by Firestore and sync after reconnection.
- Existing GurMitra 2.7 local sample data is NOT uploaded. On the first sign-in on each browser, it is preserved locally under localStorage key gurmitra_v27_test_backup and the live app starts from cloud data.
- Existing modules, logo, receipts, reports and backup/restore are retained.

IMPORTANT LIMITS / NOT YET VERIFIED
- This is a cloud-connected client build, not a deployed/production-verified release. It needs the Firestore Rules below to be published before data access will work.
- Offline entry is supported after the user has signed in online once and the browser has cached the app/data. First sign-in requires internet.
- Browser offline persistence support varies. Use a supported, current Chrome browser and keep the app installed/hosted on HTTPS.
- Firebase free quotas are limited. Do not enable Blaze billing. If free quota is exceeded, operations may pause until quota resets.
- Audit trail is intentionally omitted. There is no tamper-resistant audit log.
- Settings are currently device-local; business transaction collections are shared.
- Members can create records but cannot update/delete existing records. Owner can update/delete.
- Avoid simultaneous editing of the same record; this build does not include a conflict-resolution screen.

REQUIRED FIRESTORE RULES
In Firebase Console > Firestore Database > Rules, replace the current deny-all rules with the following, then click Publish:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() { return request.auth != null; }
    function owner() { return signedIn() && request.auth.uid == 'eN8tjLNvZyTn25MoyLIYnyCOfrF2'; }
    function member() { return signedIn() && request.auth.uid in ['eN8tjLNvZyTn25MoyLIYnyCOfrF2', '6eYr59sgnYhYmRshy0s4Kc0TMNV2', 'SeGfn62PIZRfySZfBo4f7z4XV7f1', 'mulUMpXFzUY5m3b49s3KGVUxFga2']; }
    function allowedCollection(name) {
      return name in ['farmers', 'bills', 'payments', 'production', 'sales', 'expenses'];
    }
    match /{collection}/{docId} {
      allow read: if member() && allowedCollection(collection);
      allow create: if member() && allowedCollection(collection);
      allow update, delete: if owner() && allowedCollection(collection);
    }
  }
}

SECURITY NOTES
- The Owner UID is embedded in this app and the rules. The rules are the enforcement layer; do not rely only on hidden buttons.
- Do not add broad allow read, write: if true rules.
- Do not share account passwords or OTPs. Each person should use their own registered Firebase Authentication account.
- If Firestore Rules remain deny-all, sign-in may work but shared data will not load/save.

FIRST TEST (DO NOT ENTER REAL RECORDS YET)
1. Keep GurMitra 2.7 ZIP as a backup.
2. In Firebase Console, confirm Email/Password sign-in is enabled and all four accounts exist.
3. Publish the rules above. Do not change the billing plan; remain on Spark/free.
4. Host the complete folder on an HTTPS host that stays within a free plan. Opening index.html directly is not enough for PWA/offline service worker.
5. Open the app online on one device and sign in. Test adding a TEST farmer.
6. Sign in on another device and confirm the test farmer appears.
7. Turn off internet on one device, add another TEST record, restore internet, and confirm it appears on the other device.
8. Test that a non-owner cannot cancel/update an existing bill. Test Owner access separately.
9. Only after these tests, begin entering real factory data.

FILES
- index.html: GurMitra 3.0 app
- Mukund_Organic_New_Logo.jpg: business logo
- manifest.webmanifest: install metadata
- sw.js: offline app shell cache
