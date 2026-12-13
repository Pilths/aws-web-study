// Day 2 course data: VPC networking. Loaded before the main script.
// Same shape as data/day1.js. Every AWS claim was checked against the pages listed
// above each lesson. Anything those pages did not confirm was left out.
window.DAYS = window.DAYS || {};
window.DAYS[2] = {
      day: 2,
      lessons: [
        // Sources, lesson 1:
        // vpc-1: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
        //        https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html
        //        https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html
        // vpc-2: https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html
        //        https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
        // vpc-3: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html
        //        https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
        // vpc-4: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html
        // vpc-5: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html
        //        https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html
        // vpc-6: https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html
        {
          id: "d2-l1",
          title: "Build your own network",
          story: "A VPC is your own private network inside AWS. You give it an IP range, cut it into subnets, and use route tables to decide where traffic goes. An internet gateway lets public subnets reach the internet, and a NAT gateway lets private subnets reach out without letting the internet reach in.",
          analogy: "Think of a gated industrial estate: one fenced plot (VPC), separate blocks inside it (subnets), road signs at each junction (route tables), a main gate to the highway (internet gateway), and an outbound-only loading bay (NAT gateway).",
          type: "linear",
          nodes: [
            {
              id: "vpc-1",
              step: 1,
              title: "VPC and its IP range",
              plainAction: "Create a private network and give it one block of IP addresses.",
              connectorLabel: "Next: cut it into subnets",
              connectorType: "neutral",
              simple: "A VPC (virtual private cloud) is a virtual network dedicated to your AWS account and isolated from other networks. You give it an IPv4 CIDR block, a range of addresses written like 10.0.0.0/16.",
              analogy: "Buying a fenced plot of land and deciding how many house numbers it can ever hold.",
              example: "VPC 10.0.0.0/16 in ap-southeast-1 gives 65,536 IPv4 addresses to split into subnets.",
              examTip: "A VPC IPv4 CIDR block must be between /16 (65,536 addresses) and /28 (16 addresses).",
              trap: "You cannot resize an existing CIDR block. To grow, you add another CIDR block to the VPC.",
              deeper: "After creating a VPC you can associate additional IPv4 CIDR blocks, but you cannot increase or decrease the size of an existing block. You can remove added blocks, but not the primary CIDR block the VPC was created with."
            },
            {
              id: "vpc-2",
              step: 2,
              title: "Subnets live in one AZ",
              plainAction: "Split the VPC range into subnets, each placed in one Availability Zone.",
              connectorLabel: "Next: tell traffic where to go",
              connectorType: "warn",
              simple: "A subnet is a smaller range of IP addresses inside your VPC. Each subnet sits entirely in one Availability Zone (AZ) and cannot span zones.",
              analogy: "Each block of the estate is built on one piece of ground. If that ground floods, only that block is affected.",
              example: "Subnet 10.0.1.0/24 in ap-southeast-1a and subnet 10.0.2.0/24 in ap-southeast-1b. Each /24 has 256 addresses, and AWS keeps 5 of them.",
              examTip: "To survive an AZ outage, put subnets (and copies of your servers) in at least two AZs.",
              trap: "AWS reserves 5 addresses in every subnet, the first four and the last, so a /24 gives 251 usable addresses, not 256.",
              deeper: "In 10.0.0.0/24 the reserved addresses are .0 (network address), .1 (VPC router), .2 (Amazon DNS server), .3 (reserved for future use) and .255 (broadcast, which VPCs do not support). Subnet sizes also range from /16 to /28."
            },
            {
              id: "vpc-3",
              step: 3,
              title: "Route tables",
              plainAction: "Use a route table to decide where each subnet's traffic is sent.",
              connectorLabel: "Next: open a road to the internet",
              connectorType: "neutral",
              simple: "A route table holds routes. Each route has a destination (an IP range) and a target (such as an internet gateway or NAT gateway). Every route table has a local route so everything inside the VPC can talk to each other.",
              analogy: "Road signs at a junction: traffic for the estate stays inside, traffic for the highway goes to the main gate.",
              example: "Route table rt-public: 10.0.0.0/16 to local, and 0.0.0.0/0 to the internet gateway igw-0abc.",
              examTip: "A subnet uses one route table at a time, but many subnets can share the same route table.",
              trap: "When two routes match, AWS uses the most specific one (longest prefix match), not the first one listed.",
              deeper: "Each VPC gets a main route table. A subnet with no explicit association uses the main route table. You can create custom route tables for finer control. A VPC with several IPv4 CIDR blocks gets a local route for each block."
            },
            {
              id: "vpc-4",
              step: 4,
              title: "Internet gateway and public subnets",
              plainAction: "Attach an internet gateway and route 0.0.0.0/0 to it to make a subnet public.",
              connectorLabel: "Next: private subnets that still reach out",
              connectorType: "ok",
              simple: "An internet gateway connects your VPC to the internet. A subnet is public when its route table has a direct route to the internet gateway. An instance there also needs a public IPv4 address or an Elastic IP.",
              analogy: "The estate's main gate to the highway. A block is only 'on the highway' if its road signs point to that gate.",
              example: "Web server 10.0.1.10 with public IP 203.0.113.20 sits in a subnet whose route table sends 0.0.0.0/0 to igw-0abc.",
              examTip: "Public subnet means its route table has 0.0.0.0/0 pointing to an internet gateway.",
              trap: "A public IP alone is not enough. With no route to the internet gateway, the instance still cannot reach the internet.",
              deeper: "AWS describes the internet gateway as horizontally scaled, redundant and highly available, so it does not create availability risks or bandwidth limits for your traffic. It supports IPv4 and IPv6."
            },
            {
              id: "vpc-5",
              step: 5,
              title: "NAT gateway and private subnets",
              plainAction: "Let private servers start connections to the internet while blocking connections coming in.",
              connectorLabel: "Next: the VPC you already have",
              connectorType: "warn",
              simple: "A private subnet has no direct route to the internet gateway. A NAT gateway lets its instances connect out, for example to download updates, but nothing on the internet can start a connection to them.",
              analogy: "An outbound loading bay: your staff can send trucks out and receive what they ordered, but strangers cannot drive in through it.",
              example: "App server 10.0.3.25 in a private subnet routes 0.0.0.0/0 to nat-0def, which sits in a public subnet with Elastic IP 198.51.100.8.",
              examTip: "Private instances need outbound internet only: pick a NAT gateway placed in a public subnet.",
              trap: "A NAT gateway lives in one AZ. For resilience, create one in each AZ and route each AZ's subnets to its own NAT gateway.",
              deeper: "A public NAT gateway is created in a public subnet and needs an Elastic IP at creation. A private NAT gateway connects to other VPCs or on-premises networks and cannot have an Elastic IP. NAT gateways support TCP, UDP and ICMP, start at 5 Gbps and scale up to 100 Gbps, and you cannot attach a security group to one."
            },
            {
              id: "vpc-6",
              step: 6,
              title: "The default VPC",
              plainAction: "Know what AWS already built for you in each Region.",
              connectorLabel: "End of lesson",
              connectorType: "neutral",
              simple: "Accounts created after December 4, 2013 come with a default VPC in each Region. It has a default subnet in each AZ, an attached internet gateway, and a route that sends all traffic to that gateway.",
              analogy: "A show home that is already wired to the main road, so you can move in on day one.",
              example: "Account 123456789012 opens ap-southeast-1 and finds a default VPC with one default subnet per AZ, already routed to an internet gateway.",
              examTip: "Instances in default subnets can reach the internet because the main route table already points to the internet gateway.",
              trap: "Do not assume a VPC you create yourself behaves like the default VPC. A new VPC has no internet gateway until you add one.",
              deeper: "The default VPC's DNS settings assign public DNS hostnames to instances with public IP addresses and enable DNS resolution through the Amazon-provided DNS server."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Web servers must be reachable from the internet",
              pick: "Public subnet with a route to an internet gateway",
              why: "Only a direct route to an internet gateway plus a public IP lets the internet reach them."
            },
            {
              need: "Database servers must download patches but never accept connections from the internet",
              pick: "Private subnet with a NAT gateway",
              why: "A NAT gateway allows outbound connections and blocks connections started from outside."
            }
          ],
          glossary: [
            { term: "VPC", plain: "Virtual private cloud. A virtual network dedicated to your AWS account." },
            { term: "CIDR", plain: "A way to write an IP range, like 10.0.0.0/16. A smaller number after the slash means more addresses." },
            { term: "subnet", plain: "A smaller IP range inside a VPC, placed in one Availability Zone." },
            { term: "Availability Zone", plain: "One or more separate data centers inside an AWS Region." },
            { term: "route table", plain: "A list of routes that decides where traffic from a subnet goes." },
            { term: "internet gateway", plain: "The VPC part that connects your VPC to the internet." },
            { term: "NAT gateway", plain: "Lets private instances start connections out while blocking connections coming in." },
            { term: "Elastic IP", plain: "A public IPv4 address you keep in your account and can attach to resources." }
          ]
        },
        // Sources, lesson 2:
        // fw-1, fw-2: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html
        //             https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
        // fw-3: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html
        //       https://docs.aws.amazon.com/vpc/latest/userguide/default-network-acl.html
        // fw-4: https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html
        // fw-5: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html
        //       https://docs.aws.amazon.com/vpc/latest/userguide/working-with-flow-logs.html
        {
          id: "d2-l2",
          title: "Guards on the doors: security groups and NACLs",
          story: "Two firewalls protect a VPC. A security group guards each instance and only has allow rules. A network ACL guards a whole subnet and can allow or deny. Flow logs record who talked to what, so you can check that the guards behave.",
          analogy: "Each machine has its own operator with a guest list (security group), and each block of the estate has a checkpoint with a rulebook read top to bottom (network ACL).",
          type: "linear",
          nodes: [
            {
              id: "fw-1",
              step: 1,
              title: "Security group",
              plainAction: "Attach a security group to an instance and list only the traffic you allow.",
              connectorLabel: "Next: allow by group, not by IP",
              connectorType: "ok",
              simple: "A security group is a firewall at the instance level. It only has allow rules. It is stateful: if a request is allowed in, the reply is allowed out automatically.",
              analogy: "A machine operator with a guest list. If you're not on it, you don't get in, and anyone let in can always get a reply back.",
              example: "Security group web-sg allows TCP 443 from 0.0.0.0/0. A visitor's HTTPS request gets in, and the reply goes back without any outbound rule for it.",
              examTip: "A new security group has no inbound rules (nothing gets in) and one outbound rule that allows all traffic out.",
              trap: "Security groups cannot deny. If a question asks you to block one specific IP address, a security group is the wrong tool.",
              deeper: "When several security groups are attached to one resource, their rules are added together into one set. Security groups evaluate all rules before deciding, unlike network ACLs, which stop at the first matching rule."
            },
            {
              id: "fw-2",
              step: 2,
              title: "Security group as a source",
              plainAction: "Allow traffic from another security group instead of from IP addresses.",
              connectorLabel: "Next: the subnet checkpoint",
              connectorType: "ok",
              simple: "A security group rule can name another security group as its source. Then any instance in that group is allowed, even when its IP address changes.",
              analogy: "The operator's list says 'anyone wearing a maintenance badge' instead of a list of names.",
              example: "db-sg allows TCP 3306 with source app-sg (sg-0abcdef1234567890). Every app server in app-sg can reach the database, and nothing else can.",
              examTip: "Layered app tiers: let the database security group allow the app tier's security group as the source.",
              trap: "Do not hard-code app server IPs in the database rules. They change when Auto Scaling replaces instances.",
              deeper: "A rule's source (inbound) or destination (outbound) can be an IP range or a security group ID. Referencing a group keeps rules correct as instances come and go."
            },
            {
              id: "fw-3",
              step: 3,
              title: "Network ACL",
              plainAction: "Use a network ACL to allow or deny traffic for a whole subnet.",
              connectorLabel: "Next: using both together",
              connectorType: "warn",
              simple: "A network ACL (NACL) is a firewall at the subnet level. Its rules can allow or deny. It is stateless, so return traffic must be allowed by its own rule. Rules are checked from the lowest number up, and the first match wins.",
              analogy: "A checkpoint at the block entrance with a numbered rulebook. The guard reads from rule 1 down and stops at the first rule that fits. Nobody remembers who went in, so the way out needs its own rule.",
              example: "NACL rule 90 denies 192.0.2.50/32, rule 100 allows all traffic. Traffic from 192.0.2.50 is denied at rule 90 and never reaches rule 100.",
              examTip: "Need to block a specific IP or range? Use a network ACL deny rule.",
              trap: "Rule order matters. An allow with a lower number than your deny wins, because checking stops at the first match.",
              deeper: "Each subnet is associated with exactly one network ACL at a time. A subnet with no explicit association uses the VPC's default network ACL, which allows all inbound and outbound traffic. Every NACL ends with a rule numbered * that denies anything no other rule matched, and that rule cannot be deleted."
            },
            {
              id: "fw-4",
              step: 4,
              title: "Using both together",
              plainAction: "Use security groups as the main control and NACLs as an extra subnet-wide layer.",
              connectorLabel: "Next: see what actually happened",
              connectorType: "neutral",
              simple: "AWS recommends security groups as the main way to control access. Network ACLs add a coarse extra layer, for example to deny a specific range, or as a guard rail if an instance is launched with the wrong security group.",
              analogy: "The block checkpoint stops known troublemakers for everyone, and each machine operator still checks their own guest list.",
              example: "Incoming traffic to web server 10.0.1.10 must pass the subnet's NACL, then web-sg on the instance.",
              examTip: "Security group: instance level, allow only, stateful, all rules checked. NACL: subnet level, allow and deny, stateless, numbered order.",
              trap: "With a NACL, allowing inbound port 443 is not enough. Because it is stateless, the replies going out need an outbound allow rule too.",
              deeper: "You can secure instances using only security groups. Because a NACL applies to a whole subnet, it can act as defense in depth when an instance is missing the right security group."
            },
            {
              id: "fw-5",
              step: 5,
              title: "VPC Flow Logs",
              plainAction: "Turn on flow logs to record the IP traffic going to and from network interfaces.",
              connectorLabel: "End of lesson",
              connectorType: "ok",
              simple: "VPC Flow Logs capture information about IP traffic going to and from network interfaces in your VPC. You can turn them on for a whole VPC, one subnet, or one network interface.",
              analogy: "A gate logbook that writes down who came and went, without opening their bags.",
              example: "A flow log on vpc-0abc publishes to an S3 bucket so the team can check which IP addresses tried to reach the database subnet.",
              examTip: "Troubleshooting connectivity or auditing IP traffic in a VPC points to VPC Flow Logs.",
              trap: "Flow logs do not slow anything down. They are collected outside the traffic path, so they do not affect throughput or latency.",
              deeper: "Flow log data can be published to Amazon CloudWatch Logs, Amazon S3 or Amazon Data Firehose. You can create or delete flow logs without risk to network performance."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Block one attacker's IP address from a whole subnet",
              pick: "Network ACL deny rule",
              why: "Security groups only have allow rules, so they cannot block a specific IP."
            },
            {
              need: "Only app servers may reach the database, even as app servers are replaced",
              pick: "Database security group that allows the app security group as the source",
              why: "Referencing a group keeps working when instance IPs change."
            }
          ],
          glossary: [
            { term: "security group", plain: "An instance-level firewall with allow rules only. Replies are allowed automatically." },
            { term: "network ACL", plain: "A subnet-level firewall with numbered allow and deny rules. Replies need their own rules." },
            { term: "NACL", plain: "Short for network ACL." },
            { term: "stateful", plain: "Remembers a connection, so the reply is allowed automatically." },
            { term: "stateless", plain: "Does not remember connections, so each direction needs its own rule." },
            { term: "Flow Logs", plain: "Records of IP traffic going to and from network interfaces in a VPC." }
          ]
        },
        // Sources, lesson 3:
        // con-1: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html
        // con-2: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html
        //        https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html
        // con-3: https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html
        // con-4: https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html
        //        https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
        {
          id: "d2-l3",
          title: "Connect privately: endpoints, peering, Transit Gateway",
          story: "Sometimes traffic should never touch the internet. VPC endpoints reach AWS services privately. VPC peering joins two VPCs. A transit gateway is a hub that joins many VPCs and on-premises networks in one place.",
          analogy: "A private service road to the supplier next door (endpoint), a direct bridge between two estates (peering), and a central roundabout that every estate connects to once (Transit Gateway).",
          type: "linear",
          nodes: [
            {
              id: "con-1",
              step: 1,
              title: "Gateway endpoint (S3, DynamoDB)",
              plainAction: "Reach S3 or DynamoDB from private subnets without a NAT gateway or internet gateway.",
              connectorLabel: "Next: private access to other services",
              connectorType: "ok",
              simple: "A gateway endpoint gives your VPC private access to Amazon S3 and DynamoDB. AWS adds a route to your chosen route tables that sends traffic for the service to the endpoint.",
              analogy: "A private service road straight to the warehouse next door, so trucks don't have to use the public highway.",
              example: "Private subnet 10.0.3.0/24's route table gets a route: destination pl-12345678 (the S3 prefix list), target vpce-0s3gw. The app reads from S3 with no NAT gateway.",
              examTip: "Private access to S3 or DynamoDB at no extra charge: pick a gateway endpoint.",
              trap: "Gateway endpoints only cover S3 and DynamoDB, only in the same Region, and they do not use AWS PrivateLink.",
              deeper: "There is no additional charge for gateway endpoints. Instances in subnets whose route tables are not linked to the endpoint keep using the public service endpoint. Traffic for S3 or DynamoDB in another Region goes to the internet gateway, because prefix lists are Region-specific."
            },
            {
              id: "con-2",
              step: 2,
              title: "Interface endpoint (PrivateLink)",
              plainAction: "Put a private network interface for an AWS service inside your subnet.",
              connectorLabel: "Next: join two VPCs",
              connectorType: "ok",
              simple: "An interface endpoint creates a network interface with a private IP address in your subnet. Your apps reach a supported AWS service through it using AWS PrivateLink, so traffic stays on the AWS network.",
              analogy: "The supplier opens a small service counter inside your block, with its own room number.",
              example: "Interface endpoint for Secrets Manager in subnet 10.0.3.0/24 gets IP 10.0.3.77. With private DNS on, the normal service name resolves to 10.0.3.77.",
              examTip: "Private access to most AWS services (not only S3 and DynamoDB): pick an interface endpoint, powered by AWS PrivateLink.",
              trap: "Interface endpoints are not free. You pay for each hour per AZ and per GB of data processed, unlike gateway endpoints.",
              deeper: "With private DNS enabled, and DNS hostnames and DNS resolution turned on in the VPC, AWS creates a hidden private hosted zone so the service's default DNS name resolves to the endpoint's private IPs."
            },
            {
              id: "con-3",
              step: 3,
              title: "VPC peering",
              plainAction: "Connect two VPCs directly so they talk using private IP addresses.",
              connectorLabel: "Next: connect many networks",
              connectorType: "warn",
              simple: "A VPC peering connection routes traffic between two VPCs. Both VPCs must have non-overlapping IP ranges, and each owner adds routes pointing to the other VPC.",
              analogy: "A private bridge between two estates. It only joins those two; you can't cross one bridge and then another to reach a third estate.",
              example: "VPC A 10.0.0.0/16 peers with VPC B 10.1.0.0/16. A's route table: 10.1.0.0/16 to pcx-0ab12. B's route table: 10.0.0.0/16 to pcx-0ab12.",
              examTip: "Peering is not transitive. A peered with B and A peered with C does not let B reach C.",
              trap: "VPC B cannot use VPC A's internet gateway, NAT gateway, VPN, Direct Connect or gateway endpoint through the peering connection.",
              deeper: "You cannot peer VPCs with matching or overlapping CIDR blocks. Only one peering connection can exist between the same two VPCs. The other VPC can be in another AWS account or another Region (inter-Region peering)."
            },
            {
              id: "con-4",
              step: 4,
              title: "Transit Gateway",
              plainAction: "Connect many VPCs and on-premises networks through one central hub.",
              connectorLabel: "End of lesson",
              connectorType: "ok",
              simple: "AWS Transit Gateway is a network transit hub. You attach VPCs, VPN connections and Direct Connect gateways to it, and its route tables decide where traffic goes next.",
              analogy: "A central roundabout. Each estate builds one road to it, instead of building a bridge to every other estate.",
              example: "Ten VPCs and an office VPN each attach once to tgw-0hub. Without it, joining all ten VPCs with peering would take 45 separate connections.",
              examTip: "Many VPCs plus on-premises networks that all need to talk: pick Transit Gateway over a mesh of peering connections.",
              trap: "Don't pick VPC peering for dozens of VPCs that must all reach each other. Peering is not transitive, so the connections multiply.",
              deeper: "Attachments include VPCs, VPN connections, Direct Connect gateways, and peering with other transit gateways, including in other Regions. Each attachment is associated with exactly one transit gateway route table."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "EC2 in private subnets must read S3 without internet access and with no extra cost",
              pick: "Gateway endpoint for S3",
              why: "Gateway endpoints are free and route S3 traffic privately."
            },
            {
              need: "Private access to an AWS service like Secrets Manager",
              pick: "Interface endpoint (AWS PrivateLink)",
              why: "Gateway endpoints only support S3 and DynamoDB."
            },
            {
              need: "Connect 20 VPCs and an on-premises VPN so all can talk",
              pick: "Transit Gateway",
              why: "One hub replaces a large, non-transitive mesh of peering connections."
            }
          ],
          glossary: [
            { term: "gateway endpoint", plain: "A free VPC endpoint for S3 and DynamoDB that works through route tables." },
            { term: "interface endpoint", plain: "A VPC endpoint that puts a private network interface for a service in your subnet." },
            { term: "PrivateLink", plain: "AWS technology for reaching services privately through network interfaces in your VPC." },
            { term: "prefix list", plain: "A named set of IP ranges, such as all of S3's ranges in a Region." },
            { term: "VPC peering", plain: "A direct private connection between two VPCs." },
            { term: "transitive", plain: "Passing through. Peering is not transitive: A to B to C does not work." },
            { term: "Transit Gateway", plain: "A central hub that connects many VPCs and on-premises networks." }
          ]
        }
      ],
      compare: [
        {
          need: "Firewall that can deny a specific IP range for every instance in a subnet",
          pick: "Network ACL",
          why: "NACLs work at the subnet level and have deny rules.",
          wrongOptions: [
            { name: "Security group", whyWrong: "Security groups only have allow rules, so they cannot deny an IP." },
            { name: "Route table", whyWrong: "Route tables decide where traffic goes, they don't filter it." }
          ]
        },
        {
          need: "Private instances need outbound internet for updates, with no inbound connections from the internet",
          pick: "NAT gateway in a public subnet",
          why: "It allows connections out and blocks connections started from the internet.",
          wrongOptions: [
            { name: "Internet gateway route in the private subnet", whyWrong: "That makes the subnet public and lets instances with public IPs be reached." },
            { name: "Gateway endpoint", whyWrong: "It only reaches S3 and DynamoDB, not the whole internet." }
          ]
        },
        {
          need: "Reach S3 privately from a VPC at no extra charge",
          pick: "Gateway endpoint",
          why: "Free, added as a route in your route tables.",
          wrongOptions: [
            { name: "Interface endpoint", whyWrong: "Works too, but costs per hour per AZ and per GB." },
            { name: "NAT gateway", whyWrong: "Works, but S3 traffic then goes through the NAT gateway instead of a free private route." }
          ]
        },
        {
          need: "Join many VPCs and on-premises networks so any of them can reach any other",
          pick: "Transit Gateway",
          why: "A single hub with route tables, instead of one connection per pair.",
          wrongOptions: [
            { name: "VPC peering", whyWrong: "Not transitive, so every pair needs its own connection." },
            { name: "Internet gateway", whyWrong: "Connects a VPC to the internet, not VPCs to each other." }
          ]
        }
      ],
      quiz: [
        {
          id: "q-d2-l1-1",
          lessonId: "d2-l1",
          scenario: "An instance in subnet 10.0.5.0/24 has a public IPv4 address but cannot reach the internet. The VPC has an internet gateway attached. What is the most likely cause?",
          options: [
            { text: "The subnet's route table has no 0.0.0.0/0 route to the internet gateway", correct: true, why: "Without that route the subnet is private, even if the instance has a public IP." },
            { text: "The VPC CIDR block is too small to allow internet access", correct: false, why: "CIDR size does not control internet access." },
            { text: "Internet gateways only work in the default VPC", correct: false, why: "You can attach an internet gateway to any VPC." },
            { text: "The instance needs a NAT gateway because it has a public IP", correct: false, why: "NAT gateways are for private instances, not ones with public IPs." }
          ],
          takeaway: "Public subnet = route 0.0.0.0/0 to an internet gateway. A public IP alone is not enough."
        },
        {
          id: "q-d2-l1-2",
          lessonId: "d2-l1",
          scenario: "Application servers in private subnets across two AZs need to download patches. The design must keep working if one AZ fails. What should you deploy?",
          options: [
            { text: "One NAT gateway in a private subnet in the first AZ", correct: false, why: "A public NAT gateway goes in a public subnet, and one AZ is a single point of failure." },
            { text: "A NAT gateway in a public subnet in each AZ, with each AZ routing to its own", correct: true, why: "NAT gateways are zonal, so one per AZ keeps outbound access if an AZ fails." },
            { text: "An internet gateway attached to each private subnet", correct: false, why: "Internet gateways attach to the VPC, and routing to one makes subnets public." },
            { text: "A gateway endpoint for the internet", correct: false, why: "Gateway endpoints only reach S3 and DynamoDB." }
          ],
          takeaway: "NAT gateways live in one AZ. For resilience, one per AZ in public subnets."
        },
        {
          id: "q-d2-l1-3",
          lessonId: "d2-l1",
          scenario: "A team plans subnet 10.0.8.0/28 for 16 small containers that each need their own IP. Will it fit?",
          options: [
            { text: "Yes, a /28 has 16 addresses", correct: false, why: "AWS reserves 5 addresses in every subnet." },
            { text: "Yes, if the VPC is /16", correct: false, why: "The VPC size does not change how many addresses the subnet has." },
            { text: "No, only 11 addresses are usable", correct: true, why: "16 addresses minus 5 reserved leaves 11." },
            { text: "No, subnets cannot be smaller than /24", correct: false, why: "Subnets can be as small as /28." }
          ],
          takeaway: "Every subnet loses 5 addresses: the first four and the last."
        },
        {
          id: "q-d2-l2-1",
          lessonId: "d2-l2",
          scenario: "Logs show attacks from 198.51.100.0/24 against every web server in a public subnet. How do you block this range quickly for the whole subnet?",
          options: [
            { text: "Add a deny rule to each security group", correct: false, why: "Security groups only support allow rules." },
            { text: "Add a network ACL deny rule for 198.51.100.0/24 with a low rule number", correct: true, why: "NACLs can deny, apply to the whole subnet, and the low number makes it match first." },
            { text: "Remove the internet gateway", correct: false, why: "That cuts off every user, not just the attacker." },
            { text: "Turn on VPC Flow Logs", correct: false, why: "Flow logs record traffic but block nothing." }
          ],
          takeaway: "Blocking an IP range points to a network ACL deny rule."
        },
        {
          id: "q-d2-l2-2",
          lessonId: "d2-l2",
          scenario: "A custom network ACL allows inbound TCP 443 from anywhere, but HTTPS users time out. The security group allows 443 in. What is missing?",
          options: [
            { text: "An outbound NACL rule that allows the reply traffic", correct: true, why: "NACLs are stateless, so replies need their own outbound allow." },
            { text: "An outbound security group rule for port 443", correct: false, why: "Security groups are stateful and allow replies automatically." },
            { text: "A second internet gateway", correct: false, why: "One internet gateway per VPC is enough here." },
            { text: "A route to the NAT gateway", correct: false, why: "Public web servers reply through the internet gateway, not a NAT gateway." }
          ],
          takeaway: "Stateless NACL: allow both directions. Stateful security group: replies are automatic."
        },
        {
          id: "q-d2-l2-3",
          lessonId: "d2-l2",
          scenario: "A three-tier app's database must only accept traffic from the app tier, whose instances are replaced often by Auto Scaling. What is the simplest rule?",
          options: [
            { text: "Allow the app servers' current private IPs in the database NACL", correct: false, why: "IPs change when instances are replaced." },
            { text: "Allow the whole VPC CIDR in the database security group", correct: false, why: "That lets every instance in the VPC reach the database." },
            { text: "Allow the app tier's security group as the source in the database security group", correct: true, why: "Group references follow the instances wherever their IPs go." },
            { text: "Put the database in a public subnet", correct: false, why: "That exposes it and does not limit sources." }
          ],
          takeaway: "Tier-to-tier access: reference the source security group."
        },
        {
          id: "q-d2-l3-1",
          lessonId: "d2-l3",
          scenario: "EC2 instances in private subnets copy large files to S3 through a NAT gateway, and the data processing bill is high. What lowers the cost with the least change?",
          options: [
            { text: "Move the instances to public subnets", correct: false, why: "That exposes the instances and still uses the internet path." },
            { text: "Add an S3 interface endpoint in each AZ", correct: false, why: "Works, but interface endpoints are billed per hour and per GB." },
            { text: "Peer the VPC with S3", correct: false, why: "S3 is a service, not a VPC you can peer with." },
            { text: "Add an S3 gateway endpoint to the private subnets' route tables", correct: true, why: "Gateway endpoints are free and keep S3 traffic off the NAT gateway." }
          ],
          takeaway: "S3 or DynamoDB from private subnets: a gateway endpoint, at no extra charge."
        },
        {
          id: "q-d2-l3-2",
          lessonId: "d2-l3",
          scenario: "VPC A is peered with VPC B, and VPC A is peered with VPC C. Instances in B cannot reach C. Why?",
          options: [
            { text: "Peering only works inside one AZ", correct: false, why: "Peering is not limited to one AZ." },
            { text: "VPC peering is not transitive", correct: true, why: "B and C need their own peering connection, or a transit gateway." },
            { text: "B and C are missing an internet gateway", correct: false, why: "Peering traffic does not use the internet gateway." },
            { text: "Security groups cannot reference peered VPCs", correct: false, why: "This is not why B cannot reach C." }
          ],
          takeaway: "Peering joins two VPCs only. For hub-style connectivity use Transit Gateway."
        },
        {
          id: "q-d2-l3-3",
          lessonId: "d2-l3",
          scenario: "A company wants to peer VPC 10.0.0.0/16 with a partner's VPC 10.0.128.0/17. What happens?",
          options: [
            { text: "It works, but only for the non-overlapping half", correct: false, why: "AWS rejects peering when any CIDR block overlaps." },
            { text: "It works if both are in the same Region", correct: false, why: "Region does not matter; the overlap does." },
            { text: "It works if the partner accepts the request", correct: false, why: "Acceptance cannot fix overlapping ranges." },
            { text: "It cannot be created because the CIDR blocks overlap", correct: true, why: "10.0.128.0/17 sits inside 10.0.0.0/16." }
          ],
          takeaway: "Plan non-overlapping CIDR blocks before you peer."
        }
      ]
};
