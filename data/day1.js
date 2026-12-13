// Day 1 course data — loaded before main script
// Exposes window.DAYS so the app can support multiple days.
window.DAYS = window.DAYS || {};
window.DAYS[1] = {
      day: 1,
      lessons: [
        {
          id: "d1-l1",
          title: "Who can log in",
          story: "Every AWS account starts with one owner login, and then you add safer ways for people and apps to sign in. Learning who logs in and how policies read requests keeps your account safe.",
          analogy: "Think of an office building with a master deed, named badges, temporary visitor passes, and security rules that check every door.",
          type: "linear",
          nodes: [
            {
              id: "who-1",
              step: 1,
              title: "Root user and MFA",
              plainAction: "Lock root away and enable MFA for a second sign-in code.",
              connectorLabel: "Next: human logins",
              connectorType: "warn",
              simple: "The root user is the first login created with an AWS account and has full access. MFA (Multi-Factor Authentication) adds a second code so a password alone is not enough.",
              analogy: "A building deed stays locked in a safe, and opening the safe takes a key plus a one-time code.",
              example: "In account 123456789012, the owner turns on MFA for the root user and skips root for daily work.",
              examTip: "Enable MFA on the root user first when securing a new AWS account.",
              trap: "Do not use the root user for everyday tasks or assume IAM policies can block root.",
              deeper: "The root user controls account-level owner actions like closing the account or changing core billing ownership. IAM permission policies on users and roles do not restrict the root user. SCPs (Service Control Policies) in AWS Organizations do restrict the root user in member accounts, because SCPs affect every user and role in the accounts they cover. SCPs never restrict the management account root. MFA options and console sign-in steps can evolve, so verify in AWS docs."
            },
            {
              id: "who-2",
              step: 2,
              title: "IAM users",
              plainAction: "Give each teammate their own named IAM user login.",
              connectorLabel: "Next: grouping users",
              connectorType: "neutral",
              simple: "IAM (Identity and Access Management) is the AWS service for logins and permissions. An IAM user is one login tied to one human.",
              analogy: "Each worker gets their own named badge instead of sharing one master badge.",
              example: "In account 123456789012, engineer Sam signs in with IAM user sam-dev and their own password.",
              examTip: "Create one IAM identity per human so activity logs show who acted.",
              trap: "Avoid sharing one IAM user login across multiple people.",
              deeper: "IAM users have a long-term password or access keys inside a single AWS account. For large companies with many accounts, AWS recommends workforce federation instead of creating many IAM users. Supported identity limits and defaults exist, so verify in AWS docs."
            },
            {
              id: "who-3",
              step: 3,
              title: "IAM groups",
              plainAction: "Group IAM users together so they share one permission list.",
              connectorLabel: "Next: temporary access",
              connectorType: "ok",
              simple: "An IAM group holds IAM users so you can grant permissions to a whole team at once. Groups cannot hold other groups.",
              analogy: "Putting all analysts on one roster so they all get the same floor access together.",
              example: "In account 123456789012, IAM group analysts holds three users and gets read-only access.",
              examTip: "Attach permission policies to IAM groups rather than editing each user separately.",
              trap: "Do not expect IAM groups to nest inside other IAM groups or attach to EC2 instances.",
              deeper: "IAM groups only contain IAM users and do not have their own sign-in credentials. Grouping users reduces mistakes when onboarding or offboarding team members. Group quotas apply per account, so verify in AWS docs."
            },
            {
              id: "who-4",
              step: 4,
              title: "IAM roles",
              plainAction: "Use IAM roles for temporary access by apps and trusted services.",
              connectorLabel: "Next: reading a policy",
              connectorType: "ok",
              simple: "An IAM role issues temporary security tokens instead of permanent passwords. An AWS service like EC2 (virtual server) can assume a role safely.",
              analogy: "A temporary contractor badge handed out for a job and returned when finished.",
              example: "In account 123456789012, EC2 assumes role app-s3-writer to upload files without saving keys on disk.",
              examTip: "Pick an IAM role whenever an AWS service like EC2 or Lambda needs permissions.",
              trap: "Do not create long-lived IAM user keys for an EC2 app when an IAM role fits.",
              deeper: "When an identity assumes a role, AWS STS (Security Token Service) returns temporary credentials that expire automatically. Roles also support cross-account access from account 111122223333 to account 123456789012. Token duration options vary by call, so verify in AWS docs."
            },
            {
              id: "who-5",
              step: 5,
              title: "How to read a policy",
              plainAction: "Read Effect, Action, Resource, and Condition together in every policy.",
              connectorLabel: "Next: API keys",
              connectorType: "neutral",
              simple: "Effect says Allow or Deny, Action names the API call, and Resource names the target item. Condition adds extra checks like IP address or time.",
              analogy: "A rule that says you may enter room B only if your badge is active and you are on-site.",
              example: "{\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::docs-123456789012/*\",\"Condition\":{\"IpAddress\":{\"aws:SourceIp\":\"203.0.113.0/24\"}}}",
              examTip: "Check Effect, Action, Resource, and Condition keys whenever a policy allows or blocks access.",
              trap: "Do not ignore Condition blocks; a mismatch means the statement does not match.",
              deeper: "A statement with no Condition block has no extra checks, so it applies whenever its Action and Resource match. A statement with a Condition applies only when the request details, such as the source IP address, also match. Remember that an Explicit Deny overrides an Explicit Allow. Policy syntax and condition keys are documented in AWS docs."
            },
            {
              id: "who-6",
              step: 6,
              title: "Access keys",
              plainAction: "Protect CLI and SDK access keys like passwords and rotate them.",
              connectorLabel: "Next: workforce login",
              connectorType: "risk",
              simple: "The AWS CLI (command-line tool) and SDKs (code libraries) use access keys to sign API requests. Leaked keys let attackers call AWS from anywhere.",
              analogy: "A secret API passkey printed in a config file; if dropped, anyone can use it.",
              example: "In account 123456789012, a developer runs aws s3 ls using a local CLI profile with access keys.",
              examTip: "Prefer temporary credentials or IAM roles over static access keys whenever possible.",
              trap: "Never commit access keys into source code repositories or share them in chat.",
              deeper: "IAM users can have up to two active access keys at a time to support zero-downtime key rotation. You should audit key usage regularly and disable or delete keys that are no longer needed. Key quotas and rotation workflows are covered in AWS docs."
            },
            {
              id: "who-7",
              step: 7,
              title: "IAM Identity Center",
              plainAction: "Manage workforce sign-in and permission sets across AWS accounts centrally.",
              connectorLabel: "Next: external sign-in",
              connectorType: "ok",
              simple: "IAM Identity Center (formerly AWS Single Sign-On) gives employees one sign-in portal and maps permission sets to AWS accounts. It simplifies access across many accounts.",
              analogy: "One central badge office that assigns building access across several branches.",
              example: "An admin assigns a ReadOnly permission set in account 123456789012 and account 111122223333 via IAM Identity Center.",
              examTip: "Choose IAM Identity Center for multi-account workforce access and central permission management.",
              trap: "Do not confuse IAM Identity Center workforce access with creating separate IAM users in every account.",
              deeper: "IAM Identity Center provisions short-lived access into member accounts using permission sets backed by IAM roles. It integrates with external identity providers or its built-in directory. Setup details can update, so verify in AWS docs."
            },
            {
              id: "who-8",
              step: 8,
              title: "Federation",
              plainAction: "Let external identity providers grant temporary AWS access without IAM passwords.",
              connectorLabel: "End of lesson",
              connectorType: "ok",
              simple: "Federation connects an external IdP (identity provider) to AWS using standards like SAML or OIDC. Users sign in once with company credentials and get temporary AWS access.",
              analogy: "Showing a trusted company ID at the gate to get a temporary visitor pass inside.",
              example: "Employees sign in via Okta using SAML and assume a role in account 111122223333 for temporary console access.",
              examTip: "Pick federation when users already authenticate through an external identity provider.",
              trap: "Do not create duplicate IAM user passwords when federation with an external IdP is required.",
              deeper: "Federated sessions use temporary credentials rather than long-term IAM user passwords or static keys. SAML 2.0 and OIDC are common protocols for web and app federation. Amazon Cognito handles sign-in for an app's own customers. Provider configuration steps evolve, so verify in AWS docs."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Let an EC2 instance in account 123456789012 read objects from an S3 bucket safely",
              pick: "IAM Role attached to the EC2 instance",
              why: "It provides temporary credentials automatically and avoids storing static keys on the server."
            },
            {
              need: "Let employees sign in with their existing corporate identity provider across accounts",
              pick: "IAM Identity Center or Federation",
              why: "It centralizes workforce sign-in and uses temporary access instead of separate IAM user passwords."
            }
          ],
          glossary: [
            { term: "root user", plain: "The first account owner login created with an AWS account, with unrestricted access." },
            { term: "MFA", plain: "Multi-Factor Authentication. Requires a second verification code in addition to a password." },
            { term: "IAM", plain: "Identity and Access Management. The AWS service that manages identities and permissions." },
            { term: "IAM user", plain: "A named login inside an AWS account meant for a single human user." },
            { term: "IAM group", plain: "A group of IAM users that shares attached permission policies." },
            { term: "IAM role", plain: "An identity with temporary credentials that trusted users or AWS services can assume." },
            { term: "EC2", plain: "Amazon Elastic Compute Cloud. Virtual servers running in AWS." },
            { term: "Condition", plain: "A policy block that requires extra request details, such as IP address, to match." },
            { term: "access keys", plain: "An access key ID and secret access key used to authenticate CLI or SDK API requests." },
            { term: "IAM Identity Center", plain: "AWS service for managing workforce sign-in and permissions across AWS accounts." },
            { term: "Federation", plain: "Using an external identity provider to grant temporary AWS access without separate IAM passwords." }
          ]
        },
        {
          id: "d1-l2",
          title: "How IAM evaluates requests",
          story: "Every AWS request is checked by IAM before it runs. Even broad Allow rules can be stopped if a matching policy explicitly denies the request.",
          analogy: "Security checks start with no pass (Implicit Deny), look for a matching Allow, and stop immediately if a Deny applies.",
          type: "branching",
          nodes: [
            {
              id: "ev-1",
              step: 1,
              title: "Incoming AWS request",
              plainAction: "A caller in account 111122223333 requests s3:GetObject on a bucket.",
              connectorLabel: "Continue to policy check",
              connectorType: "neutral",
              simple: "IAM gathers relevant policies that apply to the caller and target resource.",
              analogy: "Security checks your pass against applicable rules.",
              example: "In account 111122223333, a caller requests s3:GetObject on arn:aws:s3:::reports-111122223333/q1.json.",
              examTip: "IAM evaluates applicable policies together rather than stopping at one statement.",
              trap: "Do not assume an identity policy always overrides a resource policy.",
              deeper: "IAM collects identity policies, resource policies, permissions boundaries, session policies, and SCPs (Service Control Policies from AWS Organizations). If the account is a member of an AWS Organization, the SCPs must also allow the action, because they set the maximum available permissions. If a permissions boundary is attached to the calling IAM user or role, the effective permissions are only what both the boundary and the identity policy allow. Exact evaluation order details are documented at https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
              branches: [
                {
                  label: "Continue",
                  toNodeId: "ev-2"
                }
              ]
            },
            {
              id: "ev-2",
              step: 2,
              title: "Any Explicit Deny?",
              plainAction: "Check if a matching policy has Effect: Deny.",
              connectorLabel: "Explicit Deny always wins",
              connectorType: "warn",
              simple: "If any matching policy has Effect: Deny, the request is denied even if Allow exists.",
              analogy: "A stop order overrides a general pass.",
              example: "Policy {\"Effect\":\"Deny\",\"Action\":\"s3:DeleteObject\",\"Resource\":\"*\"} blocks deletes even with broad Allow.",
              examTip: "Explicit Deny always beats Explicit Allow.",
              trap: "Do not assume admin Allow rules bypass an Explicit Deny.",
              deeper: "A single matching Explicit Deny across any applicable policy type forces a Deny result. This includes Explicit Denies inside SCPs from AWS Organizations and inside permissions boundaries, not only inside identity or resource policies. Policy guardrail behavior is documented at https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
              branches: [
                {
                  label: "Yes (Explicit Deny found)",
                  toNodeId: "ev-deny"
                },
                {
                  label: "No (No Explicit Deny)",
                  toNodeId: "ev-3"
                }
              ]
            },
            {
              id: "ev-3",
              step: 3,
              title: "Any Explicit Allow?",
              plainAction: "Check if a matching policy has Effect: Allow.",
              connectorLabel: "Default is Implicit Deny",
              connectorType: "neutral",
              simple: "AWS defaults to Implicit Deny; without a matching Allow, the request is denied.",
              analogy: "A locked door stays closed unless a rule grants access.",
              example: "Policy {\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::reports-111122223333/*\"} matches.",
              examTip: "New identities start with no permissions until an Allow matches.",
              trap: "Do not confuse Implicit Deny (no Allow) with Explicit Deny (written Deny).",
              deeper: "Action, Resource, and Condition must align for a statement to grant an Explicit Allow. A matching Allow is not the last check: if an SCP or a permissions boundary applies, it must also allow the action, or the request is denied. Policy evaluation details are in AWS docs.",
              branches: [
                {
                  label: "Yes (Explicit Allow found)",
                  toNodeId: "ev-allow"
                },
                {
                  label: "No (Implicit Deny)",
                  toNodeId: "ev-deny"
                }
              ]
            },
            {
              id: "ev-allow",
              step: 4,
              title: "Request allowed",
              plainAction: "Allow the request in account 111122223333 and run the action.",
              connectorLabel: "Allowed",
              connectorType: "ok",
              outcome: "ALLOW",
              simple: "IAM permits the request and AWS runs the action.",
              analogy: "Green light at the checkpoint and entry succeeds.",
              example: "In account 111122223333, the caller reads q1.json.",
              examTip: "Same-account calls can be allowed via identity or resource policy.",
              trap: "Cross-account access typically needs permission on both sides.",
              deeper: "Allowed API calls are recorded in CloudTrail when logging is enabled. Logging behavior is covered in AWS docs."
            },
            {
              id: "ev-deny",
              step: 4,
              title: "Request denied",
              plainAction: "Block the request in account 111122223333 with AccessDenied.",
              connectorLabel: "Denied",
              connectorType: "risk",
              outcome: "DENY",
              simple: "Either an Explicit Deny blocked the call or no Allow matched.",
              analogy: "Red light at the checkpoint and entry is blocked.",
              example: "In account 111122223333, a blocked call returns AccessDenied.",
              examTip: "Check for Explicit Denies and missing Allow statements when debugging AccessDenied.",
              trap: "Adding another Allow policy will not cancel an Explicit Deny.",
              deeper: "Both Explicit Deny and Implicit Deny result in denial during authorization. Error details are documented in AWS docs."
            }
          ],
          presets: [
            {
              id: "preset-deny",
              label: "Explicit Deny Blocks Request",
              description: "A matching Deny rule applies in account 111122223333.",
              path: ["ev-1", "ev-2", "ev-deny"]
            },
            {
              id: "preset-allow",
              label: "Explicit Allow Permits Request",
              description: "No Deny applies and a matching Allow grants access in account 111122223333.",
              path: ["ev-1", "ev-2", "ev-3", "ev-allow"]
            },
            {
              id: "preset-implicit",
              label: "Implicit Deny Blocks Request",
              description: "No Deny applies and no Allow matches in account 111122223333.",
              path: ["ev-1", "ev-2", "ev-3", "ev-deny"]
            }
          ],
          pickXoverY: [
            {
              need: "Stop a specific action even when broad Allow permissions exist",
              pick: "Explicit Deny",
              why: "Explicit Deny always overrides Explicit Allow in IAM."
            },
            {
              need: "Explain why an identity with no attached policies cannot access a bucket",
              pick: "Implicit Deny",
              why: "AWS denies actions by default when no Allow statement matches."
            }
          ],
          glossary: [
            { term: "Explicit Deny", plain: "A policy rule with Effect: Deny that blocks access and overrides Allow." },
            { term: "Implicit Deny", plain: "Default denial when no matching Allow rule permits the action." },
            { term: "Explicit Allow", plain: "A policy rule with Effect: Allow that permits an action when no Deny applies." }
          ]
        },
        {
          id: "d1-l3",
          title: "AWS Organizations, SCPs, and Control Tower",
          story: "When a company grows beyond one AWS account, it uses AWS Organizations to group accounts and enforce rules across all of them at once. Service control policies limit what anyone inside a member account can do, and AWS Control Tower automates the whole setup.",
          analogy: "Think of a company with many offices. The head office sets rules every branch must follow, local managers add their own rules on top, but no branch can exceed what the head office allows.",
          type: "linear",
          nodes: [
            {
              id: "org-1",
              step: 1,
              title: "AWS Organizations",
              plainAction: "Group multiple AWS accounts under one management account.",
              connectorLabel: "Next: account hierarchy",
              connectorType: "neutral",
              simple: "AWS Organizations is the service that lets you manage a collection of AWS accounts as a single unit. One account becomes the management account and the rest are member accounts.",
              analogy: "A corporate parent company that owns several subsidiaries under one umbrella.",
              example: "Company Acme creates an organization. Account 111111111111 is the management account; accounts 222222222222 and 333333333333 are member accounts.",
              examTip: "Identify the management account as the one that created the organization.",
              trap: "Do not confuse the management account with an ordinary member account; SCPs never restrict the management account.",
              deeper: "The management account has final control over security, infrastructure, and finance policies for the whole organization and pays for all member account charges. You cannot change which account is the management account after creation. The management account is exempt from SCPs by design. These behaviors are documented at https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html"
            },
            {
              id: "org-2",
              step: 2,
              title: "Organizational Units (OUs)",
              plainAction: "Nest accounts into OUs to apply the same controls to a group.",
              connectorLabel: "Next: service control policies",
              connectorType: "neutral",
              simple: "An OU (Organizational Unit) is a folder for AWS accounts inside the organization. OUs can contain other OUs, creating a hierarchy up to five levels deep below the root.",
              analogy: "Folders inside folders on a file system, where a rule applied to a parent folder also covers every file inside it.",
              example: "Acme creates OU prod under the root, places account 222222222222 inside it, and attaches a Deny-delete-S3 SCP to prod.",
              examTip: "An SCP attached to an OU applies to all accounts and nested OUs under it.",
              trap: "Do not expect a child OU or account to re-allow an action a parent blocks; the action must be allowed by the SCPs at the root, at every OU above the account, and on the account itself.",
              deeper: "OUs inherit policies from their parent OU and from the root. An account has only the permissions that every parent above it allows, so an action blocked at any level, by a Deny or by a missing Allow, stays blocked even if the account admin has AdministratorAccess. The hierarchy can be five levels deep excluding the root and the accounts themselves. This nesting is documented at https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html"
            },
            {
              id: "org-3",
              step: 3,
              title: "Service Control Policies (SCPs)",
              plainAction: "Attach an SCP to an OU to cap what member accounts can do.",
              connectorLabel: "Next: SCPs never grant",
              connectorType: "warn",
              simple: "An SCP (Service Control Policy) sets the maximum permissions available to IAM users and roles in the member accounts it covers. SCPs never grant permissions on their own.",
              analogy: "A ceiling in a room; no matter how tall a person is, they cannot go above the ceiling.",
              example: "SCP {\"Effect\":\"Deny\",\"Action\":\"ec2:*\",\"Resource\":\"*\"} attached to OU dev-ou, which contains account 222222222222, blocks all EC2 calls in that account even if an IAM policy allows them.",
              examTip: "If an SCP denies an action, that action is blocked even if an IAM Allow policy exists in the same account.",
              trap: "Do not expect an SCP Allow to grant access; an SCP never grants permissions, so an IAM policy must still allow the action.",
              deeper: "SCPs affect all IAM users and IAM roles in the accounts they cover, including the root user of member accounts. An action must be allowed by both the applicable SCP and the account's own IAM policies to succeed. By default, every root, OU, and account has the AWS managed SCP FullAWSAccess, which allows all actions. If you remove it without attaching another SCP that allows the actions you need, every action in the affected member accounts fails. This intersection rule is documented at https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html"
            },
            {
              id: "org-4",
              step: 4,
              title: "SCPs and the management account",
              plainAction: "Remember that SCPs never apply to the management account root.",
              connectorLabel: "Next: restricting member root",
              connectorType: "warn",
              simple: "Even if you attach an SCP to the organization root, it does not restrict any user or role inside the management account. Only member accounts are affected.",
              analogy: "The head office writes rules for every branch but is not itself subject to those same rules.",
              example: "An SCP {\"Effect\":\"Deny\",\"Action\":\"s3:DeleteBucket\",\"Resource\":\"*\"} attached to the org root blocks s3:DeleteBucket in account 222222222222 but not in management account 111111111111.",
              examTip: "On the exam, if the scenario involves restricting the management account, SCPs alone cannot do it.",
              trap: "Do not assume attaching an SCP to the org root protects the management account; use IAM policies inside that account for its own limits.",
              deeper: "SCPs don't affect users or roles in the management account; they affect only the member accounts in the organization. This is documented at https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html"
            },
            {
              id: "org-5",
              step: 5,
              title: "Restricting member-account root with SCPs",
              plainAction: "Use an SCP to block root user actions in every member account.",
              connectorLabel: "Next: permissions boundaries",
              connectorType: "ok",
              simple: "An SCP can include a Condition that matches arn:aws:iam::*:root to deny actions by the root user of any member account. This is a recommended security practice.",
              analogy: "A company policy that forbids any branch manager from making purchases above a certain amount, even with their master key.",
              example: "SCP with Condition {\"ArnLike\":{\"aws:PrincipalArn\":\"arn:aws:iam::*:root\"}} attached to the org root blocks all root API calls in every member account except permitted exceptions.",
              examTip: "SCPs are how an Organization restricts a member-account root user.",
              trap: "Do not try to restrict the member-account root with an IAM permission policy; IAM permission policies on users and roles do not restrict the root user.",
              deeper: "AWS recommends attaching a Deny SCP to the organization root to block root user API calls in all member accounts, allowing only specific root-only tasks as exceptions. The example SCP and guidance are at https://docs.aws.amazon.com/organizations/latest/userguide/orgs_best-practices_member-acct.html"
            },
            {
              id: "org-6",
              step: 6,
              title: "Permissions boundaries",
              plainAction: "Attach a permissions boundary to cap an IAM entity inside one account.",
              connectorLabel: "Next: AWS Control Tower",
              connectorType: "neutral",
              simple: "A permissions boundary is an IAM policy attached to a single IAM user or role that sets the maximum permissions that entity can ever have. It does not grant any permissions itself.",
              analogy: "A speed limiter on a car that lets the driver decide direction but never allows the car to exceed 90 mph.",
              example: "In account 333333333333, role dev-role has a permissions boundary arn:aws:iam::333333333333:policy/DevBoundary that allows only s3:* and ec2:Describe*.",
              examTip: "An IAM entity can only perform actions that are allowed by both its identity policy and its permissions boundary.",
              trap: "Do not attach a permissions boundary and expect it to grant access; you still need a matching identity policy.",
              deeper: "Permissions boundaries apply within a single account and limit only the specific IAM user or role they are attached to. SCPs apply across accounts at the organization level. When both apply, an action must be allowed by the SCP, the permissions boundary, and the identity policy. This three-way intersection is documented at https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html"
            },
            {
              id: "org-7",
              step: 7,
              title: "AWS Control Tower",
              plainAction: "Use Control Tower to set up a governed multi-account environment automatically.",
              connectorLabel: "End of lesson",
              connectorType: "ok",
              simple: "AWS Control Tower sets up a landing zone, which is a pre-configured multi-account environment with accounts, OUs, SCPs, and logging already in place. It uses AWS Organizations under the hood.",
              analogy: "A contractor who builds the shell of an office building with wiring, security systems, and fire exits already installed before you move in.",
              example: "An admin launches Control Tower in management account 111111111111. It creates a Security OU with Audit account 444444444444 and Log Archive account 555555555555 automatically.",
              examTip: "Choose Control Tower when a question asks for the fastest way to set up a secure, governed multi-account AWS environment.",
              trap: "Do not confuse Control Tower controls (older name: guardrails) with custom IAM policies; controls come in three types: preventive (SCPs), detective (Config rules), and proactive.",
              deeper: "AWS Control Tower is built on top of other AWS services. It configures AWS CloudTrail for centralized logging and auditing, and it also uses AWS Organizations, IAM Identity Center, AWS CloudFormation, AWS Config, and AWS Service Catalog. Controls (the current name; guardrail is the older term you may still see) are categorized as preventive (implemented as SCPs), detective (implemented as Config rules), or proactive. The integrated services page is at https://docs.aws.amazon.com/controltower/latest/userguide/integrated-services.html"
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Block all EC2 actions in every account inside the prod OU, even for accounts with broad IAM Allow policies",
              pick: "SCP attached to the prod OU",
              why: "An SCP sets the maximum available permissions and overrides any IAM Allow in the covered member accounts."
            },
            {
              need: "Prevent one specific IAM role in account 333333333333 from ever calling iam:CreateUser, without touching other roles",
              pick: "Permissions boundary on that IAM role",
              why: "A permissions boundary limits only the attached entity inside one account and does not affect other roles."
            }
          ],
          glossary: [
            { term: "AWS Organizations", plain: "The AWS service for managing multiple accounts as a single unit under one management account." },
            { term: "management account", plain: "The account that created the organization and is never restricted by SCPs." },
            { term: "member account", plain: "Any AWS account in an organization other than the management account." },
            { term: "OU", plain: "Organizational Unit. A container for AWS accounts inside an organization, used to apply policies to a group." },
            { term: "SCP", plain: "Service Control Policy. Sets the maximum permissions for IAM users and roles in covered member accounts. Never grants permissions." },
            { term: "permissions boundary", plain: "An IAM policy attached to one user or role that sets the maximum permissions that entity can have." },
            { term: "landing zone", plain: "A pre-configured multi-account AWS environment set up by AWS Control Tower with accounts, OUs, and guardrails already in place." },
            { term: "Control Tower", plain: "AWS service that automates setting up and governing a secure multi-account AWS environment." },
            { term: "guardrail", plain: "A governance rule in AWS Control Tower, now called a control. Controls are preventive (SCPs), detective (Config rules), or proactive." }
          ]
        },
        // Lesson 4 sources (checked 2026-12-10):
        // kms-1: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html
        //        https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html
        //        https://docs.aws.amazon.com/botocore/latest/reference/services/kms/client/encrypt.html
        // kms-2: https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html
        //        https://docs.aws.amazon.com/secretsmanager/latest/userguide/security-encryption.html
        // kms-3: https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html
        //        https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html
        // kms-4: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
        //        https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html
        // kms-5: https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html
        //        https://docs.aws.amazon.com/cloudhsm/latest/userguide/cluster-architecture.html
        //        https://docs.aws.amazon.com/kms/latest/developerguide/key-store-overview.html
        //        https://docs.aws.amazon.com/decision-guides/latest/decision-guides/guide.html
        // kms-6: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html
        //        https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html
        //        https://docs.aws.amazon.com/secretsmanager/latest/userguide/replicate-secrets.html
        // kms-7: https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html
        //        https://docs.aws.amazon.com/secretsmanager/latest/userguide/integrating_parameterstore.html
        // kms-8: https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html
        //        https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html
        //        https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
        //        https://docs.aws.amazon.com/acm/latest/userguide/acm-exportable-certificates.html
        //        https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
        {
          id: "d1-l4",
          title: "Encryption keys, secrets, and certificates",
          story: "Most data in AWS is encrypted, and something has to look after the keys, the passwords your apps use, and the certificates behind HTTPS. KMS, CloudHSM, Secrets Manager, Parameter Store, and ACM each handle one part of that job.",
          analogy: "Think of a bank: KMS is the shared vault service, CloudHSM is a private vault room only your staff can open, Secrets Manager is a safe deposit box that changes its own combination, Parameter Store is a labeled filing cabinet, and ACM is the office that prints and renews ID cards.",
          type: "linear",
          nodes: [
            {
              id: "kms-1",
              step: 1,
              title: "AWS KMS and KMS keys",
              plainAction: "Let AWS KMS create and guard the keys that encrypt your data.",
              connectorLabel: "Next: who owns the key",
              connectorType: "neutral",
              simple: "AWS KMS (Key Management Service) creates and stores encryption keys called KMS keys. The key material stays inside KMS hardware and never leaves it unencrypted.",
              analogy: "A bank vault that will lock or unlock boxes for you but never hands you the master key.",
              example: "In account 123456789012, an app asks KMS key alias/app-key to encrypt a 200-byte database password, and KMS returns only the encrypted text.",
              examTip: "Pick AWS KMS when a question asks for managed encryption keys that work with services like S3, EBS, and RDS.",
              trap: "Do not send a large file to the KMS Encrypt call; it takes at most 4,096 bytes, so big data needs a data key.",
              deeper: "Each KMS key has an ARN that includes its Region and a unique key ID. KMS generates and protects key material in HSMs (hardware security modules) validated at FIPS 140-3 Security Level 3. The Encrypt call is meant for small data such as a password or a personal identifier."
            },
            {
              id: "kms-2",
              step: 2,
              title: "Customer managed, AWS managed, and AWS owned keys",
              plainAction: "Choose a customer managed key when you need control over the key.",
              connectorLabel: "Next: encrypting big data",
              connectorType: "warn",
              simple: "A customer managed key is one you create and control, including its policy, rotation, and deletion. An AWS managed key, named like aws/s3, is created and used for you by an AWS service, and you cannot change it.",
              analogy: "Your own house key versus the key a hotel keeps for your room: the hotel key works, but you cannot copy it, lend it, or change the lock.",
              example: "Account 123456789012 encrypts an S3 bucket with customer managed key alias/finance-data so it can write its own key policy and give account 111122223333 access.",
              examTip: "Pick a customer managed key when the question needs a custom key policy, cross-account access, or control over rotation or deletion.",
              trap: "Do not choose an AWS managed key for cross-account sharing; AWS managed keys do not support cross-account access.",
              deeper: "AWS managed keys rotate automatically every year, and you cannot change that schedule, edit their key policy, or call them directly in your own encryption requests. AWS managed keys sit in your account, but AWS owned keys do not: an AWS service owns them and uses them across many accounts."
            },
            {
              id: "kms-3",
              step: 3,
              title: "Envelope encryption",
              plainAction: "Encrypt data with a data key, then let KMS encrypt that data key.",
              connectorLabel: "Next: key policies and rotation",
              connectorType: "ok",
              simple: "Envelope encryption means you encrypt your data with a data key, then encrypt that data key with a KMS key. You store the encrypted data key next to the encrypted data.",
              analogy: "You lock a big suitcase with a padlock, then seal the padlock key in an envelope that only the bank vault can open.",
              example: "An app in account 123456789012 calls GenerateDataKey, encrypts a 2 GB backup on its own server with the plaintext data key, erases that key from memory, and saves the encrypted data key with the backup.",
              examTip: "When a question mentions encrypting large files with KMS, the answer is envelope encryption with GenerateDataKey.",
              trap: "Do not save the plaintext data key with the data; save only the encrypted copy.",
              deeper: "GenerateDataKey returns two copies of a new data key: a plaintext copy to use right away and a copy encrypted under your KMS key. To read the data later, you send the encrypted data key to KMS Decrypt, get the plaintext data key back, and decrypt the data locally. Secrets Manager uses this same pattern with a 256-bit AES data key for each secret."
            },
            {
              id: "kms-4",
              step: 4,
              title: "Key policies and rotation",
              plainAction: "Use the key policy to decide who can use a key, and turn on automatic rotation.",
              connectorLabel: "Next: dedicated hardware",
              connectorType: "warn",
              simple: "Every KMS key has a key policy, and it is the main way to control who can use the key. An IAM policy only works for a KMS key if the key policy lets the account use IAM policies.",
              analogy: "The vault has its own guest list at the door; your company badge only gets you in if the guest list says company badges are accepted.",
              example: "The key policy on alias/finance-data in account 123456789012 allows role arn:aws:iam::111122223333:role/report-reader to call kms:Decrypt, and that role also needs an IAM policy in account 111122223333.",
              examTip: "For cross-account KMS access, allow the other account in the key policy and give the caller an IAM policy in its own account.",
              trap: "Do not assume an IAM Allow on kms:Decrypt is enough; if the key policy does not allow it, the call is denied.",
              deeper: "Automatic rotation is optional for customer managed keys, and the default period is 365 days. Rotation creates new key material, but the key ID stays the same and KMS keeps the old material, so data encrypted earlier still decrypts. Automatic rotation works only for symmetric encryption keys whose material KMS generated; asymmetric keys, HMAC keys, and keys in custom key stores need manual rotation."
            },
            {
              id: "kms-5",
              step: 5,
              title: "AWS CloudHSM",
              plainAction: "Use CloudHSM when rules require a single-tenant HSM that your team controls.",
              connectorLabel: "Next: storing secrets",
              connectorType: "neutral",
              simple: "AWS CloudHSM gives you your own single-tenant HSMs (hardware security modules) for creating and using keys. You manage the HSM users and keys yourself, outside IAM.",
              analogy: "Renting a private vault room where only your staff hold the keys, instead of using the bank's shared vault service.",
              example: "A bank's security team in account 123456789012 creates a CloudHSM cluster in VPC vpc-0a1b2c3d with one HSM in each of two Availability Zones.",
              examTip: "Pick CloudHSM when a question requires single-tenant HSMs, full customer control of keys, or crypto interfaces that KMS does not support.",
              trap: "Do not pick CloudHSM for ordinary S3 or EBS encryption; KMS is fully managed and costs less.",
              deeper: "CloudHSM HSMs are validated at FIPS 140-2 or FIPS 140-3 Level 3 when the cluster runs in FIPS mode. Each HSM gets a network interface in a subnet of your VPC, and AWS recommends one subnet per Availability Zone for high availability. KMS can use a CloudHSM cluster as a custom key store, but AWS suggests this only when regulations require it, because it adds cost and complexity."
            },
            {
              id: "kms-6",
              step: 6,
              title: "AWS Secrets Manager",
              plainAction: "Store database passwords and API keys in Secrets Manager and rotate them automatically.",
              connectorLabel: "Next: cheaper settings storage",
              connectorType: "ok",
              simple: "AWS Secrets Manager stores secrets such as database passwords and API keys, encrypted with KMS. It can rotate a secret automatically, updating both the secret and the database.",
              analogy: "A safe deposit box that changes its own combination on a schedule and tells the right people the new one.",
              example: "In account 123456789012, secret prod/orders-db holds the RDS master password, and managed rotation changes it on the 1st and 15th of each month.",
              examTip: "Pick Secrets Manager when a question asks for automatic rotation of database credentials.",
              trap: "Do not confuse KMS key rotation with secret rotation; KMS rotation changes key material, not your database password.",
              deeper: "RDS, Aurora, Redshift, and DocumentDB offer managed rotation, which needs no Lambda function; other secrets rotate through a Lambda function. A secret can be replicated to other Regions, and when the primary secret rotates, the new value goes to the replicas. Replicating a secret to another account needs a customer managed KMS key, because the AWS managed key aws/secretsmanager cannot be used across accounts."
            },
            {
              id: "kms-7",
              step: 7,
              title: "Systems Manager Parameter Store",
              plainAction: "Keep app settings in Parameter Store, and use SecureString for values that need encryption.",
              connectorLabel: "Next: HTTPS certificates",
              connectorType: "neutral",
              simple: "Parameter Store, part of AWS Systems Manager, stores named settings such as AMI IDs, license keys, or endpoints. A SecureString parameter is encrypted with KMS.",
              analogy: "A labeled filing cabinet: cheap and tidy, with a locked drawer for sensitive papers, but nobody swaps the papers for you.",
              example: "In account 123456789012, parameter /prod/orders/api-endpoint is a String and /prod/orders/license-key is a SecureString.",
              examTip: "Pick Parameter Store for low-cost settings storage when the question does not need automatic rotation.",
              trap: "Do not pick Parameter Store when the question asks for automatic credential rotation; it has no built-in rotation.",
              deeper: "Standard parameters cost nothing extra and hold up to 4 KB, while advanced parameters hold up to 8 KB and are charged. Paths like /dev/webserver group related parameters into a hierarchy. Parameter Store can also reference a secret stored in Secrets Manager, so an app can read both from one place."
            },
            {
              id: "kms-8",
              step: 8,
              title: "AWS Certificate Manager (ACM)",
              plainAction: "Use ACM for HTTPS certificates on load balancers, CloudFront, and API Gateway.",
              connectorLabel: "End of lesson",
              connectorType: "warn",
              simple: "ACM (AWS Certificate Manager) issues and renews the SSL/TLS certificates that make HTTPS work. ACM certificates are regional, so you need one in each Region where you use it.",
              analogy: "An ID card office that prints your website's ID card and reprints it before it expires, as long as the card is in use.",
              example: "For a CloudFront distribution serving shop.example.com, the team requests the certificate in us-east-1, while their load balancer in ap-southeast-1 uses a separate certificate from that Region.",
              examTip: "A certificate for CloudFront must be requested or imported in US East (N. Virginia), us-east-1.",
              trap: "Do not expect ACM to renew an imported certificate; you must renew imported certificates yourself.",
              deeper: "ACM renews its own certificates automatically when they use DNS validation and are in use with a service such as Elastic Load Balancing or CloudFront; otherwise it emails you as expiry gets close. ACM certificates have no extra charge. ACM now also offers exportable public certificates for EC2 instances and on-premises servers, where you install each renewal yourself; older practice questions may not mention this option."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Encrypt S3 data with a key whose policy you write yourself and share with another account",
              pick: "Customer managed KMS key",
              why: "You control its key policy, rotation, and deletion, and AWS managed keys cannot be used across accounts."
            },
            {
              need: "Meet a rule that keys must live in single-tenant HSMs that your own team administers",
              pick: "AWS CloudHSM",
              why: "CloudHSM gives you single-tenant HSMs where you manage the users and keys; KMS uses a shared, AWS-managed HSM fleet."
            },
            {
              need: "Rotate an RDS master password automatically without writing rotation code",
              pick: "AWS Secrets Manager",
              why: "Secrets Manager offers managed rotation for RDS, while Parameter Store has no built-in rotation."
            },
            {
              need: "Store AMI IDs and app settings cheaply when nothing needs rotating",
              pick: "Parameter Store standard parameters",
              why: "Standard parameters cost nothing extra and SecureString adds KMS encryption where needed."
            }
          ],
          glossary: [
            { term: "AWS KMS", plain: "AWS Key Management Service. Creates, stores, and controls encryption keys inside AWS-managed HSMs." },
            { term: "KMS key", plain: "An encryption key in AWS KMS, identified by an ARN and key ID. Its key material never leaves KMS unencrypted." },
            { term: "customer managed key", plain: "A KMS key you create and control, including its key policy, rotation, and deletion." },
            { term: "AWS managed key", plain: "A KMS key an AWS service creates and uses for you, named like aws/s3. You cannot change it or use it across accounts." },
            { term: "AWS owned key", plain: "A key an AWS service owns and uses across many accounts. It is not in your account." },
            { term: "envelope encryption", plain: "Encrypting data with a data key, then encrypting that data key with a KMS key." },
            { term: "data key", plain: "A key from GenerateDataKey used to encrypt data outside KMS. You keep only its encrypted copy." },
            { term: "key policy", plain: "The resource policy on a KMS key. It is the main control over who can use the key." },
            { term: "HSM", plain: "Hardware security module. A dedicated device that does cryptographic work and stores keys securely." },
            { term: "CloudHSM", plain: "AWS service that gives you single-tenant HSMs in your VPC, where you manage the users and keys." },
            { term: "FIPS", plain: "Federal Information Processing Standards. US government security standards; FIPS 140 levels rate how secure a crypto module is." },
            { term: "Secrets Manager", plain: "AWS service that stores secrets like database passwords and can rotate them automatically." },
            { term: "Parameter Store", plain: "A Systems Manager feature for storing named settings. Standard parameters have no extra charge." },
            { term: "SecureString", plain: "A Parameter Store parameter type whose value is encrypted with KMS." },
            { term: "ACM", plain: "AWS Certificate Manager. Issues, stores, and renews SSL/TLS certificates for HTTPS." }
          ]
        },
        // Lesson 5 sources (checked 2026-12-13):
        // sec-1:  https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html
        //         https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html
        //         https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html
        // sec-2:  https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html
        //         https://docs.aws.amazon.com/config/latest/developerguide/remediation.html
        // sec-3:  https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html
        // sec-4:  https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html
        // sec-5:  https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html
        // sec-6:  https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html
        // sec-7:  https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html
        // sec-8:  https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html
        // sec-9:  https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html
        // sec-10: https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html
        //         https://docs.aws.amazon.com/waf/latest/developerguide/shield-chapter.html
        //         https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
        //         https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-protected-resources.html
        // sec-11: https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html
        //         https://docs.aws.amazon.com/waf/latest/developerguide/fms-prereq.html
        //         https://docs.aws.amazon.com/waf/latest/developerguide/ddos-advanced-summary-capabilities.html
        {
          id: "d1-l5",
          title: "Security services: which one do I need?",
          story: "AWS has a security service for almost every question you can ask about your accounts. The exam gives you the question and expects you to pick the service, so each box below starts with the need, then names the service that answers it.",
          analogy: "Think of a large office building: a visitor log, a building inspector, guards, a maintenance inspector, a records officer, a control room, a detective, a locksmith, a doorman, crowd barriers, and a head office that sends one rulebook to every branch.",
          type: "linear",
          nodes: [
            {
              id: "sec-1",
              step: 1,
              title: "Who did what: AWS CloudTrail",
              plainAction: "Need to know who made a change? Look in CloudTrail.",
              connectorLabel: "Next: what changed, and is it allowed",
              connectorType: "neutral",
              simple: "AWS CloudTrail records actions taken by a user, role, or AWS service as events, from the console, the CLI, the SDKs, and the APIs. It answers the question: who did what, and when?",
              analogy: "The building's visitor log, which notes who opened which door and at what time.",
              example: "In account 123456789012, IAM user ana-ops deletes security group sg-0abc1234, and CloudTrail event history shows the DeleteSecurityGroup call, who made it, and when.",
              examTip: "Pick CloudTrail when a question asks who made an API call, who deleted or changed a resource, or for an audit trail of account activity.",
              trap: "Do not expect S3 object reads such as GetObject in a trail by default; data events are off by default and cost extra.",
              deeper: "Event history keeps the past 90 days of management events in each Region. For longer storage, create a trail that delivers events to an S3 bucket; one copy of management events has no CloudTrail charge, but S3 storage is charged. An organization trail logs the management account and every member account, and users in member accounts cannot change or delete it."
            },
            {
              id: "sec-2",
              step: 2,
              title: "What changed, and is it allowed: AWS Config",
              plainAction: "Need a history of settings, or a check that resources follow your rules? Use AWS Config.",
              connectorLabel: "Next: active threats",
              connectorType: "neutral",
              simple: "AWS Config records the configuration of your AWS resources and how it changes over time. Config rules check those settings and mark any resource that breaks a rule as noncompliant.",
              analogy: "A building inspector with a photo of every room after each change, plus a checklist that marks rooms that break the code.",
              example: "Account 123456789012 runs a Config rule that checks S3 buckets for public read access, and bucket reports-prod is marked noncompliant after someone opens it to the public.",
              examTip: "Pick Config when a question asks what a resource looked like at a past time, for a history of configuration changes, or whether resources meet a rule.",
              trap: "Do not pick CloudTrail when the question asks whether resources meet a rule; CloudTrail logs calls but does not judge compliance.",
              deeper: "Config can notify you when resources are created, changed, or deleted, and can show the IAM policy a user, group, or role had at any time Config was recording. A conformance pack bundles many rules so you deploy and monitor them as one unit. Config can fix noncompliant resources with Systems Manager Automation documents, either AWS-provided or your own."
            },
            {
              id: "sec-3",
              step: 3,
              title: "Active threats: Amazon GuardDuty",
              plainAction: "Need to spot attacks or compromised resources? Turn on GuardDuty.",
              connectorLabel: "Next: software vulnerabilities",
              connectorType: "warn",
              simple: "Amazon GuardDuty is a threat detection service that keeps analyzing your logs for signs that a resource is under attack or already compromised. When it finds something, it creates a finding.",
              analogy: "A security guard watching the CCTV feeds around the clock and calling out anything suspicious.",
              example: "In account 123456789012, GuardDuty spots unusual network traffic from instance i-0abc1234 in its VPC flow logs, creates a finding, and an EventBridge rule sends the alert to the team.",
              examTip: "Pick GuardDuty when a question asks for intelligent threat detection or finding malicious activity, with no extra logging to set up.",
              trap: "Do not turn on VPC Flow Logs or create a trail just for GuardDuty; it reads its foundational data sources by itself once enabled.",
              deeper: "Once enabled, GuardDuty reads CloudTrail management events, VPC flow logs from EC2 instances, and DNS logs, and you do not need to enable anything else. AWS recommends managing many accounts through AWS Organizations, and findings from all accounts show on one dashboard. GuardDuty creates an event when a finding changes, so you can send findings to EventBridge for alerts or automatic responses."
            },
            {
              id: "sec-4",
              step: 4,
              title: "Software vulnerabilities: Amazon Inspector",
              plainAction: "Need to find unpatched software? Let Inspector scan it.",
              connectorLabel: "Next: sensitive data in S3",
              connectorType: "neutral",
              simple: "Amazon Inspector scans EC2 instances, container images in Amazon ECR, and Lambda functions for known software vulnerabilities and unintended network exposure.",
              analogy: "A maintenance inspector who checks every lock and window for known defects, and comes back whenever something new is fitted.",
              example: "A new CVE is published for a library installed on instance i-0abc1234 in account 123456789012, so Inspector rescans the instance and creates a finding.",
              examTip: "Pick Inspector when a question mentions CVEs, unpatched packages, or vulnerability scanning of EC2, ECR images, or Lambda.",
              trap: "Do not pick GuardDuty for software vulnerabilities; GuardDuty looks for threats in logs, while Inspector checks the installed software.",
              deeper: "You do not schedule Inspector scans; it discovers eligible resources and scans them automatically. It rescans when something changes, such as a new package or patch on an EC2 instance, or a newly published CVE (common vulnerabilities and exposures entry) that affects the resource. Each issue becomes a finding with details of the problem."
            },
            {
              id: "sec-5",
              step: 5,
              title: "Sensitive data in S3: Amazon Macie",
              plainAction: "Need to find personal data sitting in S3? Run Macie.",
              connectorLabel: "Next: one place for all findings",
              connectorType: "neutral",
              simple: "Amazon Macie finds sensitive data, such as personally identifiable information (PII), in objects in your S3 buckets, using machine learning and pattern matching.",
              analogy: "A records officer who leafs through the filing room looking for papers with ID numbers or bank details left in the wrong drawer.",
              example: "Macie analyzes bucket customer-uploads in account 123456789012 and creates a finding for a CSV file that holds names and credit card numbers.",
              examTip: "Pick Macie when a question mentions finding PII, financial data, or other sensitive data in S3.",
              trap: "Do not pick Macie to scan an RDS database or EC2 disks; Macie analyzes objects in S3 buckets.",
              deeper: "Automated sensitive data discovery samples representative objects from your buckets, so you see where sensitive data may be without scanning everything. Macie also keeps an inventory of your S3 general purpose buckets and creates a policy finding when a bucket's security changes, for example when it becomes publicly accessible. Its managed data identifiers cover PII, financial information, and credentials for many countries."
            },
            {
              id: "sec-6",
              step: 6,
              title: "One place for all findings: AWS Security Hub",
              plainAction: "Need one view of every security finding? Use Security Hub.",
              connectorLabel: "Next: investigating a finding",
              connectorType: "ok",
              simple: "AWS Security Hub collects findings from GuardDuty, Inspector, Macie, and partner products into one view. It also checks your accounts against security standards and best practices.",
              analogy: "The control room, with one wall of screens showing alerts from every guard and inspector in the building.",
              example: "Security Hub in account 123456789012 lists a GuardDuty finding, an Inspector CVE finding, and a failed best-practice check on bucket reports-prod in one place.",
              examTip: "Pick Security Hub when a question asks for one place to see findings from several security services, or to check accounts against standards such as CIS or PCI DSS.",
              trap: "Do not forget AWS Config; Security Hub needs Config enabled and recording to produce most of its control checks.",
              deeper: "Security Hub turns findings from different services into one standard format. It supports the AWS Foundational Security Best Practices standard plus CIS, PCI DSS, and NIST. AWS documentation now names this service AWS Security Hub CSPM (Cloud Security Posture Management), while most practice questions still call it Security Hub."
            },
            {
              id: "sec-7",
              step: 7,
              title: "Investigating a finding: Amazon Detective",
              plainAction: "Need the root cause behind a finding? Investigate it in Detective.",
              connectorLabel: "Next: access shared outside",
              connectorType: "neutral",
              simple: "Amazon Detective helps you investigate a security finding and find its root cause. It links CloudTrail events, VPC flow logs, and GuardDuty findings into a behavior graph.",
              analogy: "The detective who arrives after the guard raises the alarm and pins every clue on a board with string to see how they connect.",
              example: "After a GuardDuty finding about role app-s3-writer in account 123456789012, an analyst opens it in Detective to see which IP addresses and API calls the role used.",
              examTip: "Pick Detective when a question asks to investigate a finding or find its root cause, not to detect the threat.",
              trap: "Do not pick Detective to detect threats; GuardDuty detects them, and Detective helps you investigate what it found.",
              deeper: "Detective automatically pulls time-based events such as login attempts, API calls, and network traffic from CloudTrail and VPC flow logs, and takes in GuardDuty findings. An administrator account can invite member accounts to add their data to its behavior graph. From a GuardDuty finding you can move straight into Detective to investigate."
            },
            {
              id: "sec-8",
              step: 8,
              title: "Access shared outside: IAM Access Analyzer",
              plainAction: "Need to know what is shared outside your account or organization? Ask IAM Access Analyzer.",
              connectorLabel: "Next: web attacks",
              connectorType: "warn",
              simple: "IAM Access Analyzer reads the resource-based policies on things like S3 buckets, KMS keys, and IAM roles. It reports any that give access to someone outside your account or organization.",
              analogy: "A locksmith who checks the guest list on every door and points out any key handed to someone outside the company.",
              example: "An analyzer whose zone of trust is organization o-a1b2c3d4e5 reports that bucket reports-prod has a bucket policy allowing account 444455556666, which is outside the organization.",
              examTip: "Pick IAM Access Analyzer when a question asks which resources are shared with external accounts or the public.",
              trap: "Do not expect one analyzer to cover every Region; for external access it checks only resources in the Region where it is enabled.",
              deeper: "The account or organization you choose is the analyzer's zone of trust, and access from outside it creates a finding. Access Analyzer also reports unused access, such as unused roles, access keys, and passwords, and it can validate policies against IAM grammar and best practices. It covers S3 buckets, IAM roles, KMS keys, Lambda functions, SQS queues, Secrets Manager secrets, and more."
            },
            {
              id: "sec-9",
              step: 9,
              title: "Web attacks: AWS WAF",
              plainAction: "Need to block SQL injection or cross-site scripting? Put AWS WAF in front of the app.",
              connectorLabel: "Next: DDoS attacks",
              connectorType: "ok",
              simple: "AWS WAF is a web application firewall that checks web requests and blocks harmful ones, such as SQL injection or cross-site scripting.",
              analogy: "A doorman who reads every visitor's request and turns away anyone carrying a known trick or knocking far too often.",
              example: "A web ACL on the Application Load Balancer for shop.example.com blocks requests containing SQL injection and blocks any client that goes over a set request rate.",
              examTip: "Pick WAF when a question mentions SQL injection, cross-site scripting, or blocking or rate limiting web requests at layer 7.",
              trap: "Do not attach WAF to a Network Load Balancer or an EC2 instance; it protects resources such as CloudFront, Application Load Balancers, API Gateway, AppSync, and Cognito user pools.",
              deeper: "You group rules in a web ACL (web access control list) and attach it to a supported resource. Rules can block or count requests that match conditions, and can also act on sources that send more than a set number of requests in one or five minutes. Supported resources also include App Runner services, Verified Access instances, and Amplify apps."
            },
            {
              id: "sec-10",
              step: 10,
              title: "DDoS attacks: AWS Shield",
              plainAction: "Need DDoS protection? Shield Standard is already on; add Shield Advanced for more.",
              connectorLabel: "Next: rules across many accounts",
              connectorType: "warn",
              simple: "AWS Shield protects against DDoS (distributed denial of service) attacks. Shield Standard protects everyone automatically at no extra charge, and Shield Advanced is a paid subscription with more protection and support.",
              analogy: "Shield Standard is the crowd barrier every building gets; Shield Advanced is a hired response team that also helps pay for the damage.",
              example: "A game company in account 123456789012 subscribes to Shield Advanced and adds protection to its CloudFront distribution and Route 53 hosted zone before a big launch.",
              examTip: "Pick Shield Advanced when a question needs help from the Shield Response Team (SRT) during an attack or protection against bill spikes caused by an attack.",
              trap: "Do not pay for Shield Advanced just to stop SYN floods or UDP reflection attacks; Shield Standard already protects against those automatically.",
              deeper: "Shield Advanced protects only resources you add: CloudFront distributions, Route 53 hosted zones, Global Accelerator standard accelerators, Elastic IP addresses, and Application and Classic Load Balancers. Using the SRT also needs the Business or Enterprise Support plan, and cost protection comes as Shield Advanced service credits. The subscription covers standard WAF use on protected resources, and Shield Advanced can add WAF rate limiting automatically during a layer 7 attack."
            },
            {
              id: "sec-11",
              step: 11,
              title: "Rules across many accounts: AWS Firewall Manager",
              plainAction: "Need the same firewall rules in every account? Set them once in Firewall Manager.",
              connectorLabel: "End of lesson",
              connectorType: "ok",
              simple: "AWS Firewall Manager lets you set up WAF rules, Shield Advanced, security groups, network ACLs, Network Firewall, and DNS Firewall once and apply them across the accounts in AWS Organizations.",
              analogy: "Head office sending one security rulebook to every branch, and to each new branch the day it opens.",
              example: "The Firewall Manager administrator account in organization o-a1b2c3d4e5 sets a policy that puts one WAF web ACL on every CloudFront distribution in every member account.",
              examTip: "Pick Firewall Manager when a question asks to apply WAF or firewall rules across many accounts, including accounts added later, from one place.",
              trap: "Do not try Firewall Manager without its setup; it needs AWS Organizations, a Firewall Manager administrator account, and AWS Config enabled.",
              deeper: "Once you set a policy, Firewall Manager applies it automatically to new accounts and resources in scope, chosen by account, resource type, or tag. It can subscribe all member accounts to Shield Advanced and gives central monitoring of DDoS attacks. Firewall Manager policies for Shield Advanced come at no extra charge for Shield Advanced customers."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Find out which IAM user deleted a security group yesterday",
              pick: "AWS CloudTrail",
              why: "CloudTrail records each API call with the user or role that made it; Config records resource settings and checks them against rules."
            },
            {
              need: "Find unpatched packages with known CVEs on EC2 instances and ECR images",
              pick: "Amazon Inspector",
              why: "Inspector scans software for known vulnerabilities, while GuardDuty looks for threats in logs."
            },
            {
              need: "See findings from GuardDuty, Inspector, and Macie in one place",
              pick: "AWS Security Hub",
              why: "Security Hub collects and normalizes findings from these services; Detective is for investigating one finding in depth."
            },
            {
              need: "Block SQL injection on a public Application Load Balancer",
              pick: "AWS WAF",
              why: "WAF inspects web requests at layer 7; Shield is built for DDoS attacks, not request content."
            }
          ],
          glossary: [
            { term: "CloudTrail", plain: "AWS service that records actions by users, roles, and AWS services as events." },
            { term: "management event", plain: "A CloudTrail event for an action that manages a resource, such as creating or deleting it. Event history keeps 90 days of them." },
            { term: "data event", plain: "A CloudTrail event for work done inside a resource, such as reading an S3 object. Off by default and charged extra." },
            { term: "trail", plain: "A CloudTrail setup that delivers events to an S3 bucket so you can keep them longer." },
            { term: "AWS Config", plain: "AWS service that records resource configurations over time and checks them against rules." },
            { term: "Config rule", plain: "A check that AWS Config runs on resource settings, marking resources that break it as noncompliant." },
            { term: "conformance pack", plain: "A bundle of Config rules deployed and monitored as one unit." },
            { term: "GuardDuty", plain: "AWS threat detection service that analyzes CloudTrail, VPC flow logs, and DNS logs for signs of attack." },
            { term: "finding", plain: "A report a security service creates when it detects a problem." },
            { term: "Amazon Inspector", plain: "AWS service that scans EC2, ECR images, and Lambda for software vulnerabilities and network exposure." },
            { term: "CVE", plain: "Common vulnerabilities and exposures. A public list of known software security flaws, each with its own ID." },
            { term: "Macie", plain: "AWS service that finds sensitive data such as PII in S3 objects." },
            { term: "PII", plain: "Personally identifiable information. Data that identifies a person, such as a name with an ID number." },
            { term: "Security Hub", plain: "AWS service that gathers security findings into one view and checks accounts against standards. The docs now call it Security Hub CSPM." },
            { term: "Detective", plain: "AWS service for investigating findings and finding their root cause." },
            { term: "behavior graph", plain: "Detective's linked set of data from CloudTrail, VPC flow logs, and GuardDuty findings across one or more accounts." },
            { term: "IAM Access Analyzer", plain: "IAM feature that finds resources shared outside your account or organization, and unused access." },
            { term: "zone of trust", plain: "The account or organization an Access Analyzer treats as trusted. Access from outside it is reported." },
            { term: "AWS WAF", plain: "Web application firewall. Blocks harmful web requests such as SQL injection and cross-site scripting." },
            { term: "web ACL", plain: "Web access control list. The set of WAF rules you attach to a resource such as CloudFront or an Application Load Balancer." },
            { term: "DDoS", plain: "Distributed denial of service. An attack that floods a target with traffic so real users cannot get through." },
            { term: "Shield Advanced", plain: "Paid AWS Shield subscription with extra DDoS protection, SRT support, and cost protection." },
            { term: "Firewall Manager", plain: "AWS service that applies WAF, Shield Advanced, and firewall rules across the accounts in an organization." }
          ]
        }
      ],
      compare: [
        {
          need: "Give an EC2 workload temporary credentials without storing static keys on the server",
          pick: "IAM Role",
          why: "Provides temporary credentials automatically and avoids storing long-term secrets on disk.",
          wrongOptions: [
            {
              name: "IAM User Access Keys",
              whyWrong: "Long-term keys create leak risk if exposed in files or code."
            },
            {
              name: "Root User Login",
              whyWrong: "Root is the owner account login and should not be used for workloads."
            }
          ]
        },
        {
          need: "Manage sign-in and permissions for workforce users across multiple AWS accounts",
          pick: "IAM Identity Center",
          why: "Centralizes workforce access and permission sets across accounts.",
          wrongOptions: [
            {
              name: "Separate IAM Users per Account",
              whyWrong: "Managing many separate IAM user logins across accounts adds overhead and sprawl."
            },
            {
              name: "Shared Root Password",
              whyWrong: "Sharing root credentials removes individual accountability and risks owner access."
            }
          ]
        },
        {
          need: "Limit what all IAM principals in a member account can do, across every resource in that account",
          pick: "SCP (Service Control Policy)",
          why: "An SCP caps the maximum permissions for all IAM users and roles in the covered member account and applies organization-wide from one place.",
          wrongOptions: [
            {
              name: "Permissions boundary",
              whyWrong: "A permissions boundary only limits the single IAM user or role it is attached to, not all principals in an account."
            },
            {
              name: "IAM identity policy",
              whyWrong: "An identity policy grants or denies permissions for the specific identity it is attached to and does not cap other identities in the account."
            }
          ]
        },
        {
          need: "Store an RDS master password and rotate it automatically without writing rotation code",
          pick: "AWS Secrets Manager",
          why: "Secrets Manager keeps the password encrypted with KMS, and RDS supports managed rotation that needs no Lambda function.",
          wrongOptions: [
            {
              name: "Parameter Store SecureString",
              whyWrong: "Parameter Store encrypts the value but has no built-in automatic rotation."
            },
            {
              name: "KMS automatic key rotation",
              whyWrong: "KMS rotation changes the key material of a KMS key, not the database password."
            }
          ]
        },
        {
          need: "Keep encryption keys in single-tenant HSMs that your own team administers",
          pick: "AWS CloudHSM",
          why: "CloudHSM gives you single-tenant HSMs where you manage the users and keys yourself.",
          wrongOptions: [
            {
              name: "KMS customer managed key",
              whyWrong: "KMS keys live in a shared HSM fleet that AWS runs, not in single-tenant HSMs you administer."
            },
            {
              name: "AWS managed key",
              whyWrong: "An AWS service creates and uses AWS managed keys for you, and you cannot change them."
            }
          ]
        },
        {
          need: "Find out who changed a resource, versus whether the resource now meets your rules",
          pick: "CloudTrail for who, AWS Config for whether",
          why: "CloudTrail records each API call and who made it; Config records resource settings over time and marks resources that break a rule.",
          wrongOptions: [
            {
              name: "Only CloudTrail for both",
              whyWrong: "CloudTrail logs calls but does not judge whether a resource meets a rule."
            },
            {
              name: "Only GuardDuty for both",
              whyWrong: "GuardDuty looks for threats in logs; it neither audits who changed a resource nor checks rules."
            }
          ]
        },
        {
          need: "Pick the right scanner: threats in logs, flaws in software, or sensitive data in S3",
          pick: "GuardDuty, Inspector, Macie",
          why: "GuardDuty finds threats in CloudTrail, VPC flow, and DNS logs; Inspector finds software vulnerabilities in EC2, ECR, and Lambda; Macie finds sensitive data in S3.",
          wrongOptions: [
            {
              name: "Inspector for everything",
              whyWrong: "Inspector checks software and network exposure; it does not read logs for attacks or look inside S3 objects."
            },
            {
              name: "Detective to detect threats",
              whyWrong: "Detective investigates findings after they exist; GuardDuty is the one that detects."
            }
          ]
        },
        {
          need: "Stop SQL injection on a website, and survive a large DDoS flood with AWS experts on call",
          pick: "AWS WAF plus Shield Advanced",
          why: "WAF blocks harmful requests at layer 7; Shield Advanced adds DDoS protection, Shield Response Team support, and cost protection.",
          wrongOptions: [
            {
              name: "Shield Standard only",
              whyWrong: "Shield Standard covers common network floods automatically, but it does not read requests for SQL injection or give SRT support."
            },
            {
              name: "Security groups only",
              whyWrong: "Security groups filter traffic by port and address; they do not inspect web request content."
            }
          ]
        }
      ],
      quiz: [
        {
          id: "q-d1-l1-1",
          lessonId: "d1-l1",
          scenario: "A team opens AWS account 123456789012. Before adding users or running daily workloads, what should they do for the root user?",
          options: [
            {
              text: "Turn on MFA for root and stop using root daily",
              correct: true,
              why: "Enabling MFA on root and keeping daily work off root protects account 123456789012 from takeover."
            },
            {
              text: "Create root access keys and save them in a shared script file",
              correct: false,
              why: "Root access keys give unrestricted control and should not be placed in scripts."
            },
            {
              text: "Attach an IAM Deny policy directly to the root user account",
              correct: false,
              why: "IAM policies do not restrict the root user."
            },
            {
              text: "Share one root password across engineers for faster setup",
              correct: false,
              why: "Sharing root credentials removes accountability and exposes full account control."
            }
          ],
          takeaway: "Enable MFA on the root user right away and use IAM identities for daily tasks."
        },
        {
          id: "q-d1-l1-2",
          lessonId: "d1-l1",
          scenario: "In account 123456789012, an EC2 instance needs to upload reports to S3 without storing static keys on the server. Which option fits best?",
          options: [
            {
              text: "Attach an IAM role with S3 write access to EC2",
              correct: true,
              why: "An IAM role delivers temporary credentials to EC2 without storing static keys on disk."
            },
            {
              text: "Save IAM user access keys in an environment file on EC2",
              correct: false,
              why: "Static keys stored on disk can leak and require manual rotation."
            },
            {
              text: "Add the EC2 instance ID into an IAM user group",
              correct: false,
              why: "IAM groups contain IAM users, not EC2 instances."
            },
            {
              text: "Run the upload job using root user credentials",
              correct: false,
              why: "Using root credentials for workloads violates least privilege and exposes the account."
            }
          ],
          takeaway: "Use an IAM role for EC2 workloads so AWS supplies temporary credentials."
        },
        {
          id: "q-d1-l1-3",
          lessonId: "d1-l1",
          scenario: "A company builds a shopping app and needs sign-up and sign-in for thousands of its customers. Separately, its 40 employees need single sign-on to the company's AWS accounts. Which pair of services fits?",
          options: [
            {
              text: "Amazon Cognito for customers, IAM Identity Center for employees",
              correct: true,
              why: "Cognito handles sign-in for an app's own customers, and IAM Identity Center handles workforce access to AWS accounts."
            },
            {
              text: "IAM Identity Center for both customers and employees",
              correct: false,
              why: "IAM Identity Center is for workforce access to AWS accounts and AWS apps, not for an app's customers."
            },
            {
              text: "An IAM user for every customer and every employee",
              correct: false,
              why: "IAM users are for people who work in your AWS accounts, not for thousands of app customers."
            },
            {
              text: "Amazon Cognito for both customers and employees",
              correct: false,
              why: "Cognito is built for an app's customers; employee access to AWS accounts belongs in IAM Identity Center."
            }
          ],
          takeaway: "Cognito is for your app's customers; IAM Identity Center is for your employees' AWS access."
        },
        {
          id: "q-d1-l1-4",
          lessonId: "d1-l1",
          scenario: "In account 123456789012, a security review finds an app on EC2 reading S3 with IAM user access keys saved in a config file on the instance. What is the best fix?",
          options: [
            {
              text: "Attach an IAM role to the instance and delete the access keys",
              correct: true,
              why: "A role gives the instance temporary credentials, so no long-term keys are left on the server to leak."
            },
            {
              text: "Rotate the access keys every 90 days and keep them in the file",
              correct: false,
              why: "Rotation shortens the risk window, but long-term keys still sit on the server."
            },
            {
              text: "Replace the keys with root user access keys",
              correct: false,
              why: "Root keys have unrestricted access and should never be used by apps."
            },
            {
              text: "Move the keys into the application's source code",
              correct: false,
              why: "Keys in source code are even easier to leak, for example through a code repository."
            }
          ],
          takeaway: "For apps on EC2, replace stored access keys with an IAM role."
        },
        {
          id: "q-d1-l2-1",
          lessonId: "d1-l2",
          scenario: "In account 111122223333, an IAM user has broad s3:* Allow access, while an S3 bucket policy has {\"Effect\":\"Deny\",\"Principal\":\"*\",\"Action\":\"s3:PutObject\",\"Resource\":\"arn:aws:s3:::logs-111122223333/*\"}. What happens on s3:PutObject?",
          options: [
            {
              text: "The upload is blocked because explicit deny wins",
              correct: true,
              why: "A matching explicit deny always overrides any explicit allow during IAM policy evaluation."
            },
            {
              text: "The upload succeeds because s3:* grants broad access",
              correct: false,
              why: "An allow statement never overrides a matching explicit deny statement."
            },
            {
              text: "The upload succeeds if the user switches to another group",
              correct: false,
              why: "Adding another allow policy through a group does not override an explicit deny."
            },
            {
              text: "AWS queues the object until the bucket policy expires",
              correct: false,
              why: "IAM denies the request immediately rather than queuing a blocked write."
            }
          ],
          takeaway: "Explicit deny always wins over explicit allow when both match a request."
        },
        {
          id: "q-d1-l2-2",
          lessonId: "d1-l2",
          scenario: "In account 111122223333, an admin creates a new IAM user and attaches no policies or groups. The user tries to list S3 buckets. Why is the call blocked?",
          options: [
            {
              text: "Implicit deny blocks requests with no matching allow",
              correct: true,
              why: "AWS denies requests by default when no policy explicitly allows the action."
            },
            {
              text: "An explicit deny statement is added to every new user",
              correct: false,
              why: "New users start with no allow rules rather than a written explicit deny statement."
            },
            {
              text: "New users must wait for daily policy sync before calling S3",
              correct: false,
              why: "IAM policy changes take effect without waiting for a daily sync window."
            },
            {
              text: "S3 blocks all IAM users unless a bucket policy denies root",
              correct: false,
              why: "S3 does not require a root deny rule to block unpermitted IAM users."
            }
          ],
          takeaway: "New IAM identities start with implicit deny until a matching allow grants access."
        },
        {
          id: "q-d1-l2-3",
          lessonId: "d1-l2",
          scenario: "In account 111122223333, IAM user pat has no identity policy attached, but an S3 bucket policy allows pat to read objects. What happens when pat calls s3:GetObject?",
          options: [
            {
              text: "The request is allowed via the same-account resource policy",
              correct: true,
              why: "Within the same account, an explicit allow on a resource policy can permit the request when no deny matches."
            },
            {
              text: "The request is denied because identity policies are mandatory",
              correct: false,
              why: "In the same account, a matching explicit allow on a resource policy is sufficient without an identity policy."
            },
            {
              text: "The request is denied unless pat also belongs to an admin group",
              correct: false,
              why: "Admin group membership is not needed when the bucket policy allows pat in the same account."
            },
            {
              text: "The request fails until pat creates a new access key pair",
              correct: false,
              why: "Creating a new access key pair does not change IAM policy evaluation."
            }
          ],
          takeaway: "Within the same account, a resource policy allow can permit access without an identity policy."
        },
        {
          id: "q-d1-l3-1",
          lessonId: "d1-l3",
          scenario: "Account 222222222222 is a member account in Acme's AWS Organization. An SCP attached to the organization root has {\"Effect\":\"Deny\",\"Action\":\"s3:DeleteBucket\",\"Resource\":\"*\"}. An IAM admin in account 222222222222 has FullAccess. What happens when that admin tries to delete an S3 bucket?",
          options: [
            {
              text: "The delete is blocked because the SCP overrides the IAM Allow",
              correct: true,
              why: "An SCP denial in a member account blocks the action even when an IAM Allow policy exists in that account."
            },
            {
              text: "The delete succeeds because FullAccess overrides any SCP",
              correct: false,
              why: "IAM Allow policies cannot override an SCP denial; the SCP sets the maximum available permissions."
            },
            {
              text: "The delete is blocked only if the IAM admin also has a Deny policy",
              correct: false,
              why: "The SCP alone is sufficient to deny the action; a separate IAM Deny is not required."
            },
            {
              text: "The delete succeeds because SCPs only apply to IAM users, not admins",
              correct: false,
              why: "SCPs apply to all IAM users and roles in the covered member account, including admins."
            }
          ],
          takeaway: "An SCP denial in a member account blocks the action even when a full IAM Allow exists."
        },
        {
          id: "q-d1-l3-2",
          lessonId: "d1-l3",
          scenario: "An SCP with {\"Effect\":\"Deny\",\"Action\":\"ec2:*\",\"Resource\":\"*\"} is attached to the organization root of Acme's organization. Management account 111111111111 needs to launch an EC2 instance. What happens?",
          options: [
            {
              text: "The launch succeeds because SCPs never restrict the management account",
              correct: true,
              why: "SCPs do not apply to users or roles in the management account, so the action is allowed there."
            },
            {
              text: "The launch is blocked because the SCP is attached to the org root",
              correct: false,
              why: "Attaching an SCP to the org root affects only member accounts, not the management account."
            },
            {
              text: "The launch succeeds only if a matching Allow SCP is also attached",
              correct: false,
              why: "No Allow SCP is needed in the management account because SCPs have no effect there."
            },
            {
              text: "The launch is blocked unless management account has FullAWSAccess policy",
              correct: false,
              why: "The management account is exempt from SCPs regardless of which SCPs are attached to the org."
            }
          ],
          takeaway: "SCPs never restrict the management account, only member accounts."
        },
        {
          id: "q-d1-l3-3",
          lessonId: "d1-l3",
          scenario: "In account 333333333333, role dev-role has an identity policy that allows iam:CreateUser. A permissions boundary arn:aws:iam::333333333333:policy/DevBoundary is attached to dev-role and does not include iam:CreateUser. What can dev-role do?",
          options: [
            {
              text: "It cannot create users because the boundary excludes iam:CreateUser",
              correct: true,
              why: "The effective permissions are the intersection of the identity policy and the permissions boundary. iam:CreateUser is missing from the boundary, so it is not allowed."
            },
            {
              text: "It can create users because the identity policy explicitly allows iam:CreateUser",
              correct: false,
              why: "An identity policy Allow is limited by the permissions boundary; if the boundary does not allow the action, it cannot be performed."
            },
            {
              text: "It can create users because permissions boundaries only block Deny actions",
              correct: false,
              why: "A permissions boundary limits permissions to its own allowed set; actions not in the boundary are blocked even without an explicit Deny."
            },
            {
              text: "It cannot create users because all IAM actions require a separate resource policy",
              correct: false,
              why: "IAM actions do not require a separate resource policy; the block here comes from the missing action in the permissions boundary."
            }
          ],
          takeaway: "An IAM entity can only perform actions allowed by both its identity policy and its permissions boundary."
        },
        {
          id: "q-d1-l3-4",
          lessonId: "d1-l3",
          scenario: "A company wants to set up a new secure multi-account AWS environment with pre-built SCPs, centralized logging, and automated account provisioning as quickly as possible. Which service should they use?",
          options: [
            {
              text: "AWS Control Tower",
              correct: true,
              why: "Control Tower sets up a landing zone with accounts, OUs, SCPs, and logging automatically, which is the fastest path to a governed multi-account environment."
            },
            {
              text: "IAM Identity Center only",
              correct: false,
              why: "IAM Identity Center manages workforce sign-in but does not create accounts, OUs, or SCPs."
            },
            {
              text: "Manually create OUs and write custom SCPs in AWS Organizations",
              correct: false,
              why: "This approach works but is slower and requires more manual setup than AWS Control Tower provides."
            },
            {
              text: "Create an IAM policy in the management account and share it to member accounts",
              correct: false,
              why: "IAM policies inside one account do not automatically govern other accounts; this does not meet the requirement."
            }
          ],
          takeaway: "AWS Control Tower is the fastest way to set up a secure, governed multi-account environment."
        },
        {
          id: "q-d1-l3-5",
          lessonId: "d1-l3",
          scenario: "Acme wants to stop the root user of every member account, such as account 222222222222, from deleting CloudTrail trails. Which control works?",
          options: [
            {
              text: "An SCP attached to the organization root that denies cloudtrail:DeleteTrail for the root user",
              correct: true,
              why: "SCPs restrict the root user of member accounts, so a Deny SCP at the organization root covers every member account."
            },
            {
              text: "An IAM Deny policy attached to the root user in each member account",
              correct: false,
              why: "IAM permission policies do not restrict the root user."
            },
            {
              text: "A permissions boundary on the root user",
              correct: false,
              why: "Permissions boundaries attach to IAM users and roles, not to the root user."
            },
            {
              text: "An SCP attached only to the management account",
              correct: false,
              why: "SCPs never affect the management account, and this would not cover the member accounts."
            }
          ],
          takeaway: "Use an SCP to restrict the root user in member accounts."
        },
        {
          id: "q-d1-l3-6",
          lessonId: "d1-l3",
          scenario: "Account 333333333333 sits in OU dev, which sits in OU workloads under the organization root. An admin replaced FullAWSAccess on OU workloads with an SCP that allows only s3:* and ec2:*. A role in 333333333333 with AdministratorAccess calls dynamodb:CreateTable. What happens?",
          options: [
            {
              text: "It is denied because the SCP on OU workloads does not allow DynamoDB actions",
              correct: true,
              why: "An account has only the permissions every parent allows, so a missing Allow at any level blocks the action."
            },
            {
              text: "It succeeds because OU dev still has FullAWSAccess",
              correct: false,
              why: "A child OU cannot re-allow an action that a parent OU does not allow."
            },
            {
              text: "It succeeds because AdministratorAccess allows every action",
              correct: false,
              why: "IAM policies cannot go beyond what the SCPs above the account allow."
            },
            {
              text: "It is denied only if an SCP has an explicit Deny for DynamoDB",
              correct: false,
              why: "SCPs block actions they do not allow, not only actions they explicitly deny."
            }
          ],
          takeaway: "An action must be allowed by the SCPs at the root, every OU above the account, and the account."
        },
        {
          id: "q-d1-l4-1",
          lessonId: "d1-l4",
          scenario: "An app in account 123456789012 must encrypt 2 GB backup files with a KMS key before uploading them. What is the right approach?",
          options: [
            {
              text: "Call GenerateDataKey, encrypt the file locally, and store the encrypted data key with it",
              correct: true,
              why: "Envelope encryption uses a data key for the large file and keeps only the encrypted copy of that key next to the data."
            },
            {
              text: "Send each 2 GB file to the KMS Encrypt call",
              correct: false,
              why: "The Encrypt call accepts at most 4,096 bytes, so it cannot encrypt a large file directly."
            },
            {
              text: "Export the KMS key material and encrypt the files with it",
              correct: false,
              why: "KMS key material never leaves KMS unencrypted, so you cannot export it for local use."
            },
            {
              text: "Store the plaintext data key in the same S3 bucket as the files",
              correct: false,
              why: "Anyone who reads the bucket could then decrypt the files; only the encrypted data key should be stored."
            }
          ],
          takeaway: "Encrypt large data with envelope encryption: a data key from GenerateDataKey, protected by a KMS key."
        },
        {
          id: "q-d1-l4-2",
          lessonId: "d1-l4",
          scenario: "Account 123456789012 encrypts S3 data and must let a role in account 111122223333 decrypt it. The team also wants to set its own rotation period. Which key should they use?",
          options: [
            {
              text: "A customer managed KMS key with a key policy that allows account 111122223333",
              correct: true,
              why: "You control a customer managed key's policy and rotation, and its key policy can allow another account."
            },
            {
              text: "The AWS managed key aws/s3",
              correct: false,
              why: "AWS managed keys cannot be used across accounts, and you cannot change their policy or rotation."
            },
            {
              text: "An AWS owned key",
              correct: false,
              why: "AWS owned keys are not in your account, and you cannot view or change their policies."
            },
            {
              text: "An IAM policy in account 111122223333 alone, with any key",
              correct: false,
              why: "The key policy must also allow the other account; an IAM policy alone is not enough for KMS."
            }
          ],
          takeaway: "Cross-account encryption and custom rotation call for a customer managed KMS key."
        },
        {
          id: "q-d1-l4-3",
          lessonId: "d1-l4",
          scenario: "A regulator requires that a payments company keep its encryption keys in single-tenant HSMs whose users the company manages itself. Which service meets this?",
          options: [
            {
              text: "AWS CloudHSM",
              correct: true,
              why: "CloudHSM provides single-tenant HSMs, and you manage the HSM users and keys outside IAM."
            },
            {
              text: "AWS KMS with a customer managed key",
              correct: false,
              why: "KMS keys live in a shared HSM fleet that AWS operates, not single-tenant HSMs you administer."
            },
            {
              text: "AWS Secrets Manager",
              correct: false,
              why: "Secrets Manager stores and rotates secrets; it does not give you your own HSMs."
            },
            {
              text: "Parameter Store advanced parameters",
              correct: false,
              why: "Advanced parameters store larger settings values and do not provide dedicated HSMs."
            }
          ],
          takeaway: "Single-tenant HSMs under your own control point to AWS CloudHSM."
        },
        {
          id: "q-d1-l4-4",
          lessonId: "d1-l4",
          scenario: "In account 123456789012, an app reads its Amazon RDS master password from a config file. Security wants the password stored safely and changed automatically twice a month with no custom code. What should they use?",
          options: [
            {
              text: "AWS Secrets Manager with managed rotation",
              correct: true,
              why: "Secrets Manager encrypts the secret and RDS supports managed rotation, which needs no Lambda function."
            },
            {
              text: "A Parameter Store SecureString parameter",
              correct: false,
              why: "SecureString encrypts the value, but Parameter Store has no built-in automatic rotation."
            },
            {
              text: "Turn on automatic rotation for the KMS key",
              correct: false,
              why: "KMS key rotation changes key material, not the database password."
            },
            {
              text: "Move the password into a Lambda environment variable",
              correct: false,
              why: "This moves the password somewhere else but does not rotate it."
            }
          ],
          takeaway: "Automatic rotation of database credentials points to Secrets Manager."
        },
        {
          id: "q-d1-l4-5",
          lessonId: "d1-l4",
          scenario: "A team wants HTTPS on a CloudFront distribution for shop.example.com. They requested an ACM certificate in ap-southeast-1, but CloudFront does not list it. What should they do?",
          options: [
            {
              text: "Request or import the certificate in us-east-1",
              correct: true,
              why: "CloudFront uses ACM certificates only from the US East (N. Virginia) Region, us-east-1."
            },
            {
              text: "Request the certificate again in ap-southeast-1 with email validation",
              correct: false,
              why: "The validation method is not the problem; the certificate is in the wrong Region for CloudFront."
            },
            {
              text: "Store the certificate in AWS CloudHSM",
              correct: false,
              why: "CloudHSM holds keys in HSMs; it does not attach certificates to CloudFront."
            },
            {
              text: "Store the certificate as a SecureString in Parameter Store",
              correct: false,
              why: "CloudFront reads certificates from ACM, not from Parameter Store."
            }
          ],
          takeaway: "ACM certificates for CloudFront must be in us-east-1."
        },
        {
          id: "q-d1-l4-6",
          lessonId: "d1-l4",
          scenario: "A team in account 123456789012 needs a cheap place to keep AMI IDs and API endpoint URLs for several apps. Nothing needs rotating. What fits best?",
          options: [
            {
              text: "Parameter Store standard parameters",
              correct: true,
              why: "Standard parameters cost nothing extra and suit settings that do not need rotation."
            },
            {
              text: "AWS Secrets Manager secrets",
              correct: false,
              why: "Secrets Manager is built for secrets and rotation, which this case does not need."
            },
            {
              text: "AWS CloudHSM",
              correct: false,
              why: "CloudHSM manages cryptographic keys in dedicated HSMs, not app settings."
            },
            {
              text: "AWS Certificate Manager",
              correct: false,
              why: "ACM manages SSL/TLS certificates, not general settings."
            }
          ],
          takeaway: "Use Parameter Store for low-cost settings and Secrets Manager when secrets need rotation."
        },
        {
          id: "q-d1-l5-1",
          lessonId: "d1-l5",
          scenario: "Yesterday someone deleted a bucket policy in account 123456789012. The security lead wants to know which IAM user did it. Where should they look?",
          options: [
            {
              text: "AWS Config resource configuration history",
              correct: false,
              why: "Config shows how the bucket policy changed over time; the record of who made the API call comes from CloudTrail."
            },
            {
              text: "AWS CloudTrail event history",
              correct: true,
              why: "CloudTrail records each action with the user or role that made it, and event history keeps 90 days of management events."
            },
            {
              text: "Amazon GuardDuty findings for the account",
              correct: false,
              why: "GuardDuty reports likely threats; it is not an audit log of who changed what."
            },
            {
              text: "Amazon Macie findings for the bucket",
              correct: false,
              why: "Macie looks for sensitive data and bucket security issues, not for who called an API."
            }
          ],
          takeaway: "Who did what points to CloudTrail."
        },
        {
          id: "q-d1-l5-2",
          lessonId: "d1-l5",
          scenario: "A company must check all the time that every EBS volume in account 123456789012 is encrypted, and see which volumes are not. Which service fits?",
          options: [
            {
              text: "AWS CloudTrail with a multi-Region trail",
              correct: false,
              why: "CloudTrail logs API calls, but it does not judge whether resources meet a rule."
            },
            {
              text: "Amazon Inspector scans of the volumes",
              correct: false,
              why: "Inspector looks for software vulnerabilities and network exposure, not encryption settings."
            },
            {
              text: "Amazon Detective behavior graph",
              correct: false,
              why: "Detective helps investigate findings; it does not check resource settings against rules."
            },
            {
              text: "AWS Config rules on the volumes",
              correct: true,
              why: "Config rules check resource settings as they change and mark resources that break the rule as noncompliant."
            }
          ],
          takeaway: "Is this resource set up the way our rules say? That is AWS Config."
        },
        {
          id: "q-d1-l5-3",
          lessonId: "d1-l5",
          scenario: "A team wants AWS to watch for signs of attack using CloudTrail, VPC flow, and DNS logs, without setting up any of those logs themselves. What should they turn on?",
          options: [
            {
              text: "Amazon GuardDuty",
              correct: true,
              why: "GuardDuty reads these foundational data sources by itself once enabled and creates findings for likely threats."
            },
            {
              text: "Amazon Inspector",
              correct: false,
              why: "Inspector scans installed software for vulnerabilities; it does not analyze logs for attacks."
            },
            {
              text: "Amazon Detective",
              correct: false,
              why: "Detective helps investigate findings after they are raised; GuardDuty does the detecting."
            },
            {
              text: "AWS Security Hub",
              correct: false,
              why: "Security Hub collects findings from services like GuardDuty; it does not read these logs itself to detect threats."
            }
          ],
          takeaway: "Threat detection from logs, with nothing extra to enable, is GuardDuty."
        },
        {
          id: "q-d1-l5-4",
          lessonId: "d1-l5",
          scenario: "A new CVE affects a library used on 40 EC2 instances and in several container images in Amazon ECR. Which service finds the affected resources automatically?",
          options: [
            {
              text: "Amazon GuardDuty findings",
              correct: false,
              why: "GuardDuty looks for threats in activity and logs, not for known flaws in installed software."
            },
            {
              text: "AWS Config with conformance packs",
              correct: false,
              why: "Config checks resource settings against rules, not the software packages inside instances and images."
            },
            {
              text: "Amazon Inspector",
              correct: true,
              why: "Inspector scans EC2 instances and ECR images and rescans when a new CVE affecting them is published."
            },
            {
              text: "Amazon Macie automated discovery",
              correct: false,
              why: "Macie looks for sensitive data in S3, not software vulnerabilities."
            }
          ],
          takeaway: "CVEs and unpatched software point to Amazon Inspector."
        },
        {
          id: "q-d1-l5-5",
          lessonId: "d1-l5",
          scenario: "Customers upload files to S3 bucket customer-uploads. Compliance wants to know whether any files contain passport numbers or credit card numbers. What should the team use?",
          options: [
            {
              text: "IAM Access Analyzer for S3",
              correct: false,
              why: "Access Analyzer reports who outside your trust zone can reach the bucket, not what the files contain."
            },
            {
              text: "Amazon Macie",
              correct: true,
              why: "Macie uses machine learning and pattern matching to find sensitive data such as PII and financial data in S3 objects."
            },
            {
              text: "Amazon Inspector",
              correct: false,
              why: "Inspector scans EC2, ECR images, and Lambda for software flaws, not S3 file contents."
            },
            {
              text: "AWS CloudTrail data events",
              correct: false,
              why: "Data events record who read or wrote objects, not what personal data is inside them."
            }
          ],
          takeaway: "Sensitive data or PII in S3 points to Macie."
        },
        {
          id: "q-d1-l5-6",
          lessonId: "d1-l5",
          scenario: "A public Application Load Balancer for shop.example.com keeps receiving requests with SQL injection in the query string. What blocks these requests?",
          options: [
            {
              text: "AWS Shield Standard",
              correct: false,
              why: "Shield Standard protects against common network-level DDoS floods; it does not inspect requests for SQL injection."
            },
            {
              text: "A security group rule on the load balancer",
              correct: false,
              why: "Security groups filter by port and address and cannot read what a web request contains."
            },
            {
              text: "An AWS WAF web ACL on the load balancer",
              correct: true,
              why: "WAF inspects web requests and has rules that block SQL injection, and it supports Application Load Balancers."
            },
            {
              text: "Amazon GuardDuty with an EventBridge rule",
              correct: false,
              why: "GuardDuty detects threats in logs; it does not sit in front of the load balancer to block requests."
            }
          ],
          takeaway: "SQL injection and cross-site scripting point to AWS WAF."
        },
        {
          id: "q-d1-l5-7",
          lessonId: "d1-l5",
          scenario: "A gaming company expects large DDoS attacks at launch. It wants AWS DDoS experts to call during an attack and protection against bill spikes the attack causes. What should it add?",
          options: [
            {
              text: "AWS Shield Advanced",
              correct: true,
              why: "Shield Advanced gives access to the Shield Response Team and cost protection through service credits."
            },
            {
              text: "AWS Shield Standard",
              correct: false,
              why: "Shield Standard is automatic and free, but it includes no response team or cost protection."
            },
            {
              text: "AWS WAF rate limiting rules",
              correct: false,
              why: "Rate limiting rules slow busy clients at layer 7, but they bring no response team or cost protection."
            },
            {
              text: "AWS Firewall Manager",
              correct: false,
              why: "Firewall Manager applies protections across accounts; the response team and cost protection come from Shield Advanced."
            }
          ],
          takeaway: "DDoS experts on call and cost protection point to Shield Advanced."
        },
        {
          id: "q-d1-l5-8",
          lessonId: "d1-l5",
          scenario: "Organization o-a1b2c3d4e5 wants a list of S3 buckets, KMS keys, and IAM roles whose policies let accounts outside the organization in. Which service gives this?",
          options: [
            {
              text: "Amazon Macie bucket inventory",
              correct: false,
              why: "Macie focuses on sensitive data and S3 bucket security; it does not check KMS key or IAM role policies."
            },
            {
              text: "AWS CloudTrail organization trail",
              correct: false,
              why: "A trail records calls that were made; it does not read policies to show who could get access."
            },
            {
              text: "Amazon Detective behavior graph",
              correct: false,
              why: "Detective investigates findings; it does not analyze resource policies for outside access."
            },
            {
              text: "IAM Access Analyzer with the organization as its zone of trust",
              correct: true,
              why: "Access Analyzer reads resource-based policies and creates a finding for each resource shared outside the zone of trust."
            }
          ],
          takeaway: "Resources shared outside your account or organization point to IAM Access Analyzer."
        }
      ]
};
