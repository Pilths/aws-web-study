// Day 1 quick checks: two short questions after each concept, keyed by node id.
// Every answer comes from the docs-checked text of that concept in data/day1.js.
(function () {
window.CHECKS = window.CHECKS || {};
Object.assign(window.CHECKS, {
  "who-1": [
    { q: "You just opened a new AWS account. What should you secure first?",
      options: [
        { text: "Turn on MFA for the root user", correct: true, why: "Right. The first step for a new account is MFA on root." },
        { text: "Create access keys for the root user", correct: false, why: "Root should not be used for daily work, so it needs no keys." },
        { text: "Share the root password with the team", correct: false, why: "Root has full access. Lock it away and give people their own logins." }
      ] },
    { q: "Can an IAM permission policy limit what the root user does?",
      options: [
        { text: "Yes, attach a Deny policy to the root user", correct: false, why: "IAM permission policies do not restrict the root user." },
        { text: "No, IAM policies on users and roles don't restrict root", correct: true, why: "Right. Only SCPs can limit root, and only in member accounts." },
        { text: "Yes, as long as MFA is turned on", correct: false, why: "MFA protects the sign-in. It does not limit permissions." }
      ] }
  ],
  "who-2": [
    { q: "Three engineers need console access. What's the best setup?",
      options: [
        { text: "One shared IAM user for all three", correct: false, why: "Logs could not tell which person did what." },
        { text: "Let them use the root user", correct: false, why: "Root is for rare owner tasks, never daily work." },
        { text: "One IAM user for each engineer", correct: true, why: "Right. One identity per person, so logs show who acted." }
      ] },
    { q: "Why give each person their own IAM identity?",
      options: [
        { text: "So activity logs show who acted", correct: true, why: "Right. Shared logins hide who did what." },
        { text: "So each person gets root access", correct: false, why: "Nobody should get root for daily work." },
        { text: "Because IAM users can't have passwords otherwise", correct: false, why: "Any IAM user can have a password. The point is knowing who acted." }
      ] }
  ],
  "who-3": [
    { q: "Ten analysts need the same read-only access. What's simplest?",
      options: [
        { text: "Edit the policy on each of the ten users", correct: false, why: "It works, but it's slow and easy to get wrong." },
        { text: "Put them in an IAM group and attach the policy once", correct: true, why: "Right. The group shares one permission list." },
        { text: "Put them in a group inside another group", correct: false, why: "IAM groups cannot nest." }
      ] },
    { q: "What can an IAM group contain?",
      options: [
        { text: "Other IAM groups", correct: false, why: "Groups cannot hold other groups." },
        { text: "EC2 instances", correct: false, why: "Groups don't attach to EC2. Use a role for that." },
        { text: "IAM users only", correct: true, why: "Right. Groups hold users, nothing else." }
      ] }
  ],
  "who-4": [
    { q: "An app on EC2 must upload files to S3. How should it get permissions?",
      options: [
        { text: "Give the instance an IAM role", correct: true, why: "Right. The role hands out temporary credentials, with no keys on disk." },
        { text: "Save an IAM user's access keys on the server", correct: false, why: "Long-lived keys on disk can leak. A role fits better." },
        { text: "Use the root user's credentials", correct: false, why: "Root is never for apps or daily work." }
      ] },
    { q: "What do you get when you assume an IAM role?",
      options: [
        { text: "A permanent password", correct: false, why: "Roles have no permanent password." },
        { text: "Temporary credentials that expire", correct: true, why: "Right. AWS STS issues them and they expire automatically." },
        { text: "A new IAM user", correct: false, why: "Assuming a role creates no user." }
      ] }
  ],
  "who-5": [
    { q: "A statement allows s3:GetObject only when aws:SourceIp is 203.0.113.0/24. A request comes from 198.51.100.7. What does this statement do?",
      options: [
        { text: "It allows the request, because the Action matches", correct: false, why: "Action, Resource and Condition must all match." },
        { text: "It writes an explicit Deny", correct: false, why: "A statement that doesn't match simply doesn't apply. It is not a Deny." },
        { text: "Nothing. The condition doesn't match, so it grants nothing", correct: true, why: "Right. A statement only applies when its Condition matches." }
      ] },
    { q: "Which part of a policy names the API call?",
      options: [
        { text: "Action", correct: true, why: "Right. For example s3:GetObject." },
        { text: "Effect", correct: false, why: "Effect only says Allow or Deny." },
        { text: "Resource", correct: false, why: "Resource names the target item, like a bucket." }
      ] }
  ],
  "who-6": [
    { q: "A developer wants to commit access keys to the app's Git repo. What do you say?",
      options: [
        { text: "Fine, if the repo is private", correct: false, why: "Never commit keys, private repo or not." },
        { text: "Don't. Use a role or temporary credentials instead", correct: true, why: "Right. Keys in code can leak, and anyone holding them can call AWS." },
        { text: "Fine, if the keys are rotated every year", correct: false, why: "Rotation doesn't make committing keys safe." }
      ] },
    { q: "How many active access keys can an IAM user have, and why?",
      options: [
        { text: "One, because keys can't be rotated", correct: false, why: "Keys can be rotated, and two active keys make it smooth." },
        { text: "As many as you like", correct: false, why: "The limit is two active keys at a time." },
        { text: "Two, so you can rotate keys with no downtime", correct: true, why: "Right. Make the new key, switch over, then delete the old one." }
      ] }
  ],
  "who-7": [
    { q: "200 employees need access to 30 AWS accounts with one sign-in. What fits?",
      options: [
        { text: "IAM Identity Center", correct: true, why: "Right. One portal, with permission sets mapped to each account." },
        { text: "An IAM user in every account for every person", correct: false, why: "That's thousands of logins to manage." },
        { text: "Share the root user of each account", correct: false, why: "Root is never shared for daily work." }
      ] },
    { q: "In IAM Identity Center, what do you assign to give a user access in an account?",
      options: [
        { text: "Access keys", correct: false, why: "Identity Center gives short-lived access, not static keys." },
        { text: "A permission set", correct: true, why: "Right. It's backed by an IAM role in that account." },
        { text: "An SCP", correct: false, why: "SCPs cap what accounts can do. They don't give a person access." }
      ] }
  ],
  "who-8": [
    { q: "Staff already sign in with the company's SAML identity provider. They need temporary console access. What fits?",
      options: [
        { text: "New IAM users with new passwords", correct: false, why: "Duplicate passwords are what federation avoids." },
        { text: "Amazon Cognito", correct: false, why: "Cognito handles sign-in for an app's own customers, not staff." },
        { text: "Federation with that identity provider", correct: true, why: "Right. They sign in once and get temporary AWS access." }
      ] },
    { q: "Which standards does federation commonly use?",
      options: [
        { text: "SAML 2.0 and OIDC", correct: true, why: "Right. Those are the common protocols." },
        { text: "SSH keys", correct: false, why: "SSH is for logging in to servers, not AWS federation." },
        { text: "Access keys", correct: false, why: "Federation gives temporary credentials instead of static keys." }
      ] }
  ],
  "ev-1": [
    { q: "An account is in an AWS Organization. Its IAM policy allows an action, but no SCP allows it. Result?",
      options: [
        { text: "Allowed, because the IAM policy allows it", correct: false, why: "The SCP must also allow the action." },
        { text: "Denied", correct: true, why: "Right. SCPs set the maximum, so the SCP must allow it too." },
        { text: "Allowed, but only for admins", correct: false, why: "Admins are capped by SCPs too." }
      ] },
    { q: "A role's permissions boundary allows only s3:*. Its identity policy allows s3:* and ec2:*. Can it call ec2:RunInstances?",
      options: [
        { text: "Yes, the identity policy allows it", correct: false, why: "The boundary sets the maximum, and it has no EC2." },
        { text: "Yes, but only with MFA", correct: false, why: "MFA doesn't widen a boundary." },
        { text: "No", correct: true, why: "Right. It gets only what both the boundary and the identity policy allow." }
      ] }
  ],
  "ev-2": [
    { q: "One policy allows s3:*. Another explicitly denies s3:DeleteObject. A delete request comes in. Result?",
      options: [
        { text: "Denied", correct: true, why: "Right. An explicit Deny always beats an Allow." },
        { text: "Allowed, because the Allow is broader", correct: false, why: "Broader doesn't matter. The Deny wins." },
        { text: "It depends on which policy was attached first", correct: false, why: "Order doesn't matter. Any matching explicit Deny wins." }
      ] },
    { q: "A user with AdministratorAccess hits an explicit Deny in an SCP. Result?",
      options: [
        { text: "Allowed, because admins can do anything", correct: false, why: "No Allow can cancel an explicit Deny." },
        { text: "Denied", correct: true, why: "Right. An admin Allow doesn't bypass an explicit Deny." },
        { text: "Allowed in the console only", correct: false, why: "The Deny applies however the call is made." }
      ] }
  ],
  "ev-3": [
    { q: "A brand-new IAM user with no policies calls s3:ListBucket. Result?",
      options: [
        { text: "Allowed by default", correct: false, why: "New identities start with no permissions." },
        { text: "Denied by an explicit Deny", correct: false, why: "Nobody wrote a Deny. Nothing allowed it, which is implicit deny." },
        { text: "Denied by implicit deny", correct: true, why: "Right. With no matching Allow, the answer is no." }
      ] },
    { q: "What's the difference between implicit and explicit deny?",
      options: [
        { text: "Implicit means no Allow matched; explicit means a written Deny matched", correct: true, why: "Right." },
        { text: "Implicit means a written Deny; explicit means no Allow", correct: false, why: "It's the other way round." },
        { text: "There is no difference", correct: false, why: "Both block, but for different reasons, and you fix them differently." }
      ] }
  ],
  "ev-allow": [
    { q: "A same-account request to read q1.json is allowed. What can grant it?",
      options: [
        { text: "Only a resource policy", correct: false, why: "An identity policy can grant it too." },
        { text: "An identity policy or a resource policy", correct: true, why: "Right. In the same account, either can grant it." },
        { text: "An SCP", correct: false, why: "SCPs never grant permissions." }
      ] },
    { q: "For cross-account access, where is permission usually needed?",
      options: [
        { text: "Only in the caller's identity policy", correct: false, why: "The other account usually has to allow it too." },
        { text: "Only in the root user's settings", correct: false, why: "Root isn't involved." },
        { text: "On both sides", correct: true, why: "Right. Usually both accounts must allow it." }
      ] }
  ],
  "ev-deny": [
    { q: "A call returns AccessDenied. A teammate adds another Allow policy and it's still denied. Likely reason?",
      options: [
        { text: "An explicit Deny still matches", correct: true, why: "Right. No extra Allow can cancel an explicit Deny." },
        { text: "AWS only reads the first Allow policy", correct: false, why: "IAM evaluates all applicable policies together." },
        { text: "Allow policies only work for root", correct: false, why: "Root isn't the issue here." }
      ] },
    { q: "When you debug AccessDenied, what two things do you check?",
      options: [
        { text: "Region and instance type", correct: false, why: "Those don't decide IAM authorization." },
        { text: "Explicit Denies and missing Allows", correct: true, why: "Right. Those are the two ways to end up denied." },
        { text: "Password length and MFA", correct: false, why: "Those affect sign-in, not this decision." }
      ] }
  ],
  "org-1": [
    { q: "Which account pays for all member account charges in an organization?",
      options: [
        { text: "Each member account pays on its own", correct: false, why: "The management account pays for all member charges." },
        { text: "Whichever account has the most users", correct: false, why: "Billing doesn't depend on users." },
        { text: "The management account", correct: true, why: "Right. It pays for everything in the organization." }
      ] },
    { q: "Can you change which account is the management account later?",
      options: [
        { text: "No", correct: true, why: "Right. It's fixed once the organization is created." },
        { text: "Yes, from the console", correct: false, why: "It can't be changed after creation." },
        { text: "Yes, with an SCP", correct: false, why: "SCPs don't change roles in the organization." }
      ] }
  ],
  "org-2": [
    { q: "An SCP on OU prod denies s3:DeleteBucket. An account in a child OU under prod has AdministratorAccess. Can it delete a bucket?",
      options: [
        { text: "Yes, because child OUs start fresh", correct: false, why: "Child OUs inherit from every parent above them." },
        { text: "No", correct: true, why: "Right. A block at any level above stays in force." },
        { text: "Yes, because the account has admin access", correct: false, why: "SCPs cap admins too." }
      ] },
    { q: "How many levels deep can OUs nest below the root?",
      options: [
        { text: "Two", correct: false, why: "OUs can go deeper than two." },
        { text: "No limit", correct: false, why: "There is a limit of five levels." },
        { text: "Five", correct: true, why: "Right. Up to five levels, not counting the root and accounts." }
      ] }
  ],
  "org-3": [
    { q: "The SCP allows s3:*, but no IAM policy grants S3 to a user in that member account. Can the user read S3?",
      options: [
        { text: "No", correct: true, why: "Right. An SCP never grants permissions. An IAM policy must still allow it." },
        { text: "Yes, the SCP allows it", correct: false, why: "SCPs only set the maximum. They don't grant." },
        { text: "Yes, if the SCP is attached at the root", correct: false, why: "Where it's attached doesn't change that SCPs never grant." }
      ] },
    { q: "Someone removes FullAWSAccess from an OU and attaches no other SCP that allows actions. What happens?",
      options: [
        { text: "Nothing changes", correct: false, why: "FullAWSAccess is what allowed the actions." },
        { text: "Every action in the affected member accounts fails", correct: true, why: "Right. Nothing is left that allows anything." },
        { text: "Only the root user is blocked", correct: false, why: "Every user and role in those accounts is affected." }
      ] }
  ],
  "org-4": [
    { q: "You need to stop bucket deletions in the management account. Will an SCP on the org root do it?",
      options: [
        { text: "Yes", correct: false, why: "SCPs never apply to the management account." },
        { text: "Yes, if attached directly to the management account", correct: false, why: "SCPs still don't apply to it." },
        { text: "No. Use IAM policies inside the management account", correct: true, why: "Right. SCPs never restrict the management account." }
      ] },
    { q: "An SCP on the org root denies s3:DeleteBucket. Where is it blocked?",
      options: [
        { text: "In member accounts only", correct: true, why: "Right. The management account is exempt." },
        { text: "In every account, management included", correct: false, why: "The management account is never restricted by SCPs." },
        { text: "Nowhere, SCPs must be attached to OUs", correct: false, why: "SCPs can be attached to the root." }
      ] }
  ],
  "org-5": [
    { q: "How do you restrict the root user of member accounts?",
      options: [
        { text: "An IAM policy attached to root", correct: false, why: "IAM permission policies don't restrict the root user." },
        { text: "An SCP with a condition that matches arn:aws:iam::*:root", correct: true, why: "Right. SCPs are how an organization limits member-account root." },
        { text: "A permissions boundary on root", correct: false, why: "Boundaries attach to an IAM user or role." }
      ] },
    { q: "Which condition key does the example SCP use to match member-account root?",
      options: [
        { text: "aws:SourceIp", correct: false, why: "That checks the caller's IP, not who is calling." },
        { text: "aws:CurrentTime", correct: false, why: "That checks the time, not who is calling." },
        { text: "aws:PrincipalArn", correct: true, why: "Right. It matches arn:aws:iam::*:root." }
      ] }
  ],
  "org-6": [
    { q: "A role's boundary allows s3:* and ec2:Describe*. Its identity policy allows only s3:GetObject. What can it do?",
      options: [
        { text: "Only s3:GetObject", correct: true, why: "Right. It gets what both allow." },
        { text: "s3:* and ec2:Describe*", correct: false, why: "A boundary doesn't grant. It only caps." },
        { text: "Nothing", correct: false, why: "Both allow s3:GetObject, so that works." }
      ] },
    { q: "Where do you attach a permissions boundary?",
      options: [
        { text: "To an OU", correct: false, why: "That's an SCP." },
        { text: "To a single IAM user or role", correct: true, why: "Right." },
        { text: "To an S3 bucket", correct: false, why: "That would be a bucket policy." }
      ] }
  ],
  "org-7": [
    { q: "What's the fastest way to set up a secure, governed multi-account environment?",
      options: [
        { text: "Build the organization, OUs and SCPs by hand", correct: false, why: "It works, but it's not the fastest." },
        { text: "IAM Identity Center on its own", correct: false, why: "That handles sign-in, not the whole environment." },
        { text: "AWS Control Tower", correct: true, why: "Right. It sets up a landing zone with accounts, OUs, SCPs and logging." }
      ] },
    { q: "What are the three types of Control Tower controls?",
      options: [
        { text: "Preventive, detective and proactive", correct: true, why: "Right. Preventive uses SCPs, detective uses Config rules." },
        { text: "Allow, deny and audit", correct: false, why: "Those aren't the control types." },
        { text: "Read, write and admin", correct: false, why: "Those aren't the control types." }
      ] }
  ],
  "kms-1": [
    { q: "An app must encrypt a 50 MB file with KMS. How?",
      options: [
        { text: "Send the file to the KMS Encrypt call", correct: false, why: "Encrypt takes at most 4,096 bytes." },
        { text: "Use a data key (envelope encryption)", correct: true, why: "Right. The Encrypt call takes at most 4,096 bytes." },
        { text: "Export the KMS key and encrypt locally", correct: false, why: "KMS key material never leaves KMS unencrypted." }
      ] },
    { q: "Does KMS key material ever leave KMS unencrypted?",
      options: [
        { text: "Yes, when you download it", correct: false, why: "You can't download it unencrypted." },
        { text: "Yes, when the key rotates", correct: false, why: "Rotation happens inside KMS." },
        { text: "No", correct: true, why: "Right. It stays inside KMS hardware." }
      ] }
  ],
  "kms-2": [
    { q: "You need to share encrypted S3 data with another account. Which key?",
      options: [
        { text: "A customer managed key", correct: true, why: "Right. You write its key policy and can allow the other account." },
        { text: "The AWS managed key aws/s3", correct: false, why: "AWS managed keys don't support cross-account access." },
        { text: "Any key, sharing is automatic", correct: false, why: "Sharing needs a key policy you control." }
      ] },
    { q: "A key named aws/s3 is which kind?",
      options: [
        { text: "Customer managed key", correct: false, why: "Customer managed keys are ones you create and control." },
        { text: "AWS managed key", correct: true, why: "Right. An AWS service created it for you, and you can't change it." },
        { text: "A CloudHSM key", correct: false, why: "CloudHSM keys live in your own HSMs." }
      ] }
  ],
  "kms-3": [
    { q: "In envelope encryption, what do you store next to the encrypted data?",
      options: [
        { text: "The plaintext data key", correct: false, why: "Never store the plaintext key with the data." },
        { text: "The KMS key", correct: false, why: "The KMS key never leaves KMS." },
        { text: "The encrypted data key", correct: true, why: "Right. Only the encrypted copy is stored." }
      ] },
    { q: "Which KMS call gives you a data key?",
      options: [
        { text: "GenerateDataKey", correct: true, why: "Right." },
        { text: "Encrypt", correct: false, why: "Encrypt encrypts up to 4,096 bytes. It doesn't hand you a data key." },
        { text: "CreateKey", correct: false, why: "That creates a KMS key, not a data key." }
      ] }
  ],
  "kms-4": [
    { q: "A role in 111122223333 has an IAM Allow for kms:Decrypt on a key in 123456789012. The key policy doesn't allow it. Result?",
      options: [
        { text: "Allowed, the IAM policy is enough", correct: false, why: "Without the key policy, the call is denied." },
        { text: "Denied", correct: true, why: "Right. The key policy must allow it too." },
        { text: "Allowed with MFA", correct: false, why: "MFA doesn't replace the key policy." }
      ] },
    { q: "What is the main way to control who can use a KMS key?",
      options: [
        { text: "An SCP", correct: false, why: "SCPs cap accounts. They aren't the key's own control." },
        { text: "A bucket policy", correct: false, why: "Bucket policies control S3 buckets, not keys." },
        { text: "The key policy", correct: true, why: "Right. Every KMS key has one." }
      ] }
  ],
  "kms-5": [
    { q: "Compliance requires single-tenant HSMs and full customer control of keys. What fits?",
      options: [
        { text: "AWS CloudHSM", correct: true, why: "Right. Your own HSMs, and you manage users and keys." },
        { text: "A KMS customer managed key", correct: false, why: "KMS is fully managed, not single-tenant HSMs you control." },
        { text: "AWS Secrets Manager", correct: false, why: "That stores secrets. It doesn't give you HSMs." }
      ] },
    { q: "You need ordinary EBS encryption at low cost and effort. What fits?",
      options: [
        { text: "AWS CloudHSM", correct: false, why: "More cost and more work than this needs." },
        { text: "AWS KMS", correct: true, why: "Right. Fully managed and costs less." },
        { text: "AWS Certificate Manager", correct: false, why: "ACM handles TLS certificates, not disk encryption." }
      ] }
  ],
  "kms-6": [
    { q: "Your RDS master password must change automatically. What fits?",
      options: [
        { text: "Parameter Store", correct: false, why: "It has no built-in rotation." },
        { text: "KMS key rotation", correct: false, why: "That changes key material, not your password." },
        { text: "AWS Secrets Manager", correct: true, why: "Right. It can rotate the secret and update the database." }
      ] },
    { q: "Turning on KMS key rotation changes what?",
      options: [
        { text: "The key material", correct: true, why: "Right." },
        { text: "The database password", correct: false, why: "That's secret rotation in Secrets Manager." },
        { text: "The IAM user's password", correct: false, why: "KMS doesn't touch IAM passwords." }
      ] }
  ],
  "kms-7": [
    { q: "You need cheap storage for AMI IDs and endpoints, with no rotation. What fits?",
      options: [
        { text: "Secrets Manager", correct: false, why: "It works, but its strength is rotation, which isn't needed." },
        { text: "Parameter Store", correct: true, why: "Right. Low-cost settings storage." },
        { text: "AWS Certificate Manager", correct: false, why: "ACM is for TLS certificates." }
      ] },
    { q: "Which Parameter Store type is encrypted with KMS?",
      options: [
        { text: "String", correct: false, why: "A plain String isn't encrypted." },
        { text: "Every parameter, always", correct: false, why: "Only SecureString parameters are encrypted." },
        { text: "SecureString", correct: true, why: "Right." }
      ] }
  ],
  "kms-8": [
    { q: "A certificate for CloudFront must be requested or imported in which Region?",
      options: [
        { text: "us-east-1 (N. Virginia)", correct: true, why: "Right. CloudFront needs it there." },
        { text: "The Region of your origin", correct: false, why: "CloudFront certificates must be in us-east-1." },
        { text: "Any Region", correct: false, why: "ACM certificates are regional, and CloudFront uses us-east-1." }
      ] },
    { q: "You imported a certificate into ACM. Who renews it?",
      options: [
        { text: "ACM, automatically", correct: false, why: "ACM renews certificates it issued, not imported ones." },
        { text: "You do", correct: true, why: "Right. ACM doesn't renew imported certificates." },
        { text: "CloudFront", correct: false, why: "CloudFront doesn't renew certificates." }
      ] }
  ],
  "sec-1": [
    { q: "Who deleted security group sg-0abc1234, and when?",
      options: [
        { text: "AWS Config", correct: false, why: "Config tracks settings and rules. CloudTrail names the caller." },
        { text: "Amazon GuardDuty", correct: false, why: "GuardDuty looks for threats, not an audit trail." },
        { text: "AWS CloudTrail", correct: true, why: "Right. It records who made each call." }
      ] },
    { q: "Are S3 GetObject reads in a CloudTrail trail by default?",
      options: [
        { text: "No. Data events are off by default and cost extra", correct: true, why: "Right." },
        { text: "Yes, every call is logged by default", correct: false, why: "Data events like GetObject are off by default." },
        { text: "Only for public buckets", correct: false, why: "Public or not, data events are off by default." }
      ] }
  ],
  "sec-2": [
    { q: "Which buckets allow public read, and when did that change?",
      options: [
        { text: "AWS CloudTrail", correct: false, why: "It logs calls but doesn't judge compliance." },
        { text: "AWS Config", correct: true, why: "Right. It records configuration history and checks rules." },
        { text: "Amazon Inspector", correct: false, why: "Inspector scans software for vulnerabilities." }
      ] },
    { q: "A resource breaks a Config rule. How is it marked?",
      options: [
        { text: "Deleted", correct: false, why: "Config marks it. It doesn't delete it." },
        { text: "Quarantined", correct: false, why: "Config marks it noncompliant, nothing more." },
        { text: "Noncompliant", correct: true, why: "Right." }
      ] }
  ],
  "sec-3": [
    { q: "You want to detect a compromised instance from unusual traffic with little setup. What fits?",
      options: [
        { text: "Amazon GuardDuty", correct: true, why: "Right. Intelligent threat detection from your logs." },
        { text: "Amazon Inspector", correct: false, why: "Inspector checks installed software for CVEs." },
        { text: "Amazon Macie", correct: false, why: "Macie finds sensitive data in S3." }
      ] },
    { q: "Do you need to create VPC Flow Logs for GuardDuty?",
      options: [
        { text: "Yes, it can't work without them", correct: false, why: "GuardDuty reads them by itself." },
        { text: "No", correct: true, why: "Right. It reads its foundational data sources by itself once enabled." },
        { text: "Yes, and a CloudTrail trail too", correct: false, why: "Neither is needed just for GuardDuty." }
      ] }
  ],
  "sec-4": [
    { q: "A new CVE affects a package on your EC2 instances. Which service finds it?",
      options: [
        { text: "Amazon GuardDuty", correct: false, why: "GuardDuty looks for threats in logs, not installed software." },
        { text: "Amazon Detective", correct: false, why: "Detective investigates findings." },
        { text: "Amazon Inspector", correct: true, why: "Right. It scans EC2, ECR images and Lambda for known vulnerabilities." }
      ] },
    { q: "What can Amazon Inspector scan?",
      options: [
        { text: "EC2 instances, ECR container images and Lambda functions", correct: true, why: "Right." },
        { text: "S3 objects for personal data", correct: false, why: "That's Macie." },
        { text: "CloudTrail logs for threats", correct: false, why: "That's GuardDuty." }
      ] }
  ],
  "sec-5": [
    { q: "You need to find credit card numbers in files stored in S3. What fits?",
      options: [
        { text: "Amazon Inspector", correct: false, why: "Inspector looks for software vulnerabilities." },
        { text: "Amazon Macie", correct: true, why: "Right. It finds sensitive data in S3 objects." },
        { text: "AWS Config", correct: false, why: "Config checks resource settings, not file contents." }
      ] },
    { q: "Can Macie scan an RDS database for personal data?",
      options: [
        { text: "Yes", correct: false, why: "Macie works on S3 objects." },
        { text: "Yes, with an agent installed", correct: false, why: "Macie analyzes S3 buckets, not databases." },
        { text: "No, Macie analyzes objects in S3 buckets", correct: true, why: "Right." }
      ] }
  ],
  "sec-6": [
    { q: "You want GuardDuty, Inspector and Macie findings in one place, plus CIS checks. What fits?",
      options: [
        { text: "AWS Security Hub", correct: true, why: "Right." },
        { text: "Amazon Detective", correct: false, why: "Detective investigates a finding. It isn't the one view." },
        { text: "AWS CloudTrail", correct: false, why: "CloudTrail records API calls." }
      ] },
    { q: "Security Hub needs which service enabled for most of its control checks?",
      options: [
        { text: "AWS Shield Advanced", correct: false, why: "Shield isn't required." },
        { text: "AWS Config", correct: true, why: "Right. Config must be enabled and recording." },
        { text: "AWS WAF", correct: false, why: "WAF isn't required." }
      ] }
  ],
  "sec-7": [
    { q: "GuardDuty flagged a role. You need the root cause. What fits?",
      options: [
        { text: "Run GuardDuty again", correct: false, why: "GuardDuty detects. Detective investigates." },
        { text: "Amazon Macie", correct: false, why: "Macie finds sensitive data in S3." },
        { text: "Amazon Detective", correct: true, why: "Right. It links CloudTrail, flow logs and findings to investigate." }
      ] },
    { q: "Does Amazon Detective detect threats?",
      options: [
        { text: "No, it helps you investigate findings", correct: true, why: "Right. GuardDuty does the detecting." },
        { text: "Yes, it's the main threat detector", correct: false, why: "That's GuardDuty." },
        { text: "Only DDoS attacks", correct: false, why: "DDoS protection is Shield." }
      ] }
  ],
  "sec-8": [
    { q: "Which buckets and keys are shared outside your organization?",
      options: [
        { text: "AWS Config", correct: false, why: "Config checks rules you set. Access Analyzer is built to find outside access." },
        { text: "IAM Access Analyzer", correct: true, why: "Right. It reports resource policies that grant outside access." },
        { text: "Amazon Macie", correct: false, why: "Macie looks inside objects for sensitive data." }
      ] },
    { q: "One analyzer is enabled in us-east-1. Does it cover external access in other Regions?",
      options: [
        { text: "Yes, it covers every Region", correct: false, why: "For external access it checks only its own Region." },
        { text: "Yes, if the zone of trust is the organization", correct: false, why: "The zone of trust doesn't change the Region scope." },
        { text: "No, only the Region where it is enabled", correct: true, why: "Right." }
      ] }
  ],
  "sec-9": [
    { q: "You need to block SQL injection on an Application Load Balancer. What fits?",
      options: [
        { text: "AWS WAF", correct: true, why: "Right. It checks web requests at layer 7." },
        { text: "AWS Shield Standard", correct: false, why: "Shield protects against DDoS, not SQL injection." },
        { text: "A security group", correct: false, why: "Security groups filter ports and IPs, not request content." }
      ] },
    { q: "Can you attach AWS WAF to a Network Load Balancer?",
      options: [
        { text: "Yes", correct: false, why: "NLB isn't on the list WAF protects." },
        { text: "No", correct: true, why: "Right. WAF protects CloudFront, ALB, API Gateway, AppSync and Cognito user pools." },
        { text: "Yes, with Shield Advanced", correct: false, why: "Shield Advanced doesn't change where WAF attaches." }
      ] }
  ],
  "sec-10": [
    { q: "You need the Shield Response Team during an attack and protection from bill spikes. What fits?",
      options: [
        { text: "AWS Shield Standard", correct: false, why: "Standard is automatic but doesn't include those." },
        { text: "AWS WAF alone", correct: false, why: "WAF filters requests. It doesn't include the SRT." },
        { text: "AWS Shield Advanced", correct: true, why: "Right. Those are Advanced features." }
      ] },
    { q: "Do you need to pay extra for protection from SYN floods?",
      options: [
        { text: "No. Shield Standard covers it automatically", correct: true, why: "Right." },
        { text: "Yes, you need Shield Advanced", correct: false, why: "Standard already protects against SYN floods." },
        { text: "Yes, you need WAF", correct: false, why: "Standard already protects against SYN floods." }
      ] }
  ],
  "sec-11": [
    { q: "You need one WAF web ACL on every CloudFront distribution in every account, including accounts added later. What fits?",
      options: [
        { text: "Set up WAF by hand in each account", correct: false, why: "That misses accounts added later and is slow." },
        { text: "AWS Firewall Manager", correct: true, why: "Right. Set it once, applied across the organization." },
        { text: "AWS Security Hub", correct: false, why: "Security Hub shows findings. It doesn't apply rules." }
      ] },
    { q: "What does Firewall Manager need before it works?",
      options: [
        { text: "Only AWS WAF", correct: false, why: "It needs Organizations, an admin account and Config." },
        { text: "AWS Control Tower", correct: false, why: "Control Tower isn't one of its requirements." },
        { text: "AWS Organizations, an administrator account and AWS Config", correct: true, why: "Right." }
      ] }
  ]
});
})();
