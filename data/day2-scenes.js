// Day 2 animated scenes, keyed by flowchart node id (see data/day2.js).
// Same format as data/day1-scenes.js: nodes, groups, links, steps or caption.
// Every path below was checked against the AWS documentation page in `source`.
(function () {
window.SCENES = window.SCENES || {};
Object.assign(window.SCENES, {
  // ---------------------------------------------------------------- Lesson 1
  "vpc-1": {
    title: "One VPC, one IP range",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-cidr-blocks.html",
    h: 170,
    groups: [{ id: "vpc", label: "VPC 10.0.0.0/16 (65,536 addresses)", x: 12, y: 20, w: 336, h: 135 }],
    nodes: [
      { id: "a", icon: "server", tone: "aws", label: "Server", sub: "10.0.1.10", x: 90, y: 80 },
      { id: "b", icon: "database", tone: "aws", label: "Database", sub: "10.0.3.25", x: 270, y: 80 }
    ],
    links: [{ id: "l1", from: "a", to: "b" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Both addresses come from the VPC's range, 10.0.0.0/16." },
      { link: "l1", dir: -1, kind: "reply", text: "Inside one VPC they reach each other by private IP." }
    ]
  },
  "vpc-2": {
    title: "Each subnet sits in exactly one AZ",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html",
    h: 200,
    groups: [
      { id: "az1", label: "AZ 1a: 10.0.1.0/24", x: 10, y: 20, w: 165, h: 165 },
      { id: "az2", label: "AZ 1b: 10.0.2.0/24", x: 185, y: 20, w: 165, h: 165 }
    ],
    nodes: [
      { id: "w1", icon: "server", tone: "aws", label: "Web 1", sub: "10.0.1.10", x: 92, y: 95 },
      { id: "w2", icon: "server", tone: "aws", label: "Web 2", sub: "10.0.2.10", x: 267, y: 95 }
    ],
    links: [{ id: "l1", from: "w1", to: "w2", quiet: true }],
    caption: "A subnet can't span zones, so two AZs means two subnets. Each /24 gives 251 usable addresses after AWS keeps 5."
  },
  "vpc-3": {
    title: "The route table picks the next hop",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html",
    h: 210,
    nodes: [
      { id: "ec2", icon: "server", tone: "aws", label: "Instance", sub: "10.0.1.10", x: 50, y: 95 },
      { id: "rt", icon: "router", tone: "aws", label: "Route table", sub: "rt-public", x: 180, y: 95 },
      { id: "db", icon: "database", tone: "aws", label: "10.0.3.25", sub: "local route", x: 305, y: 40 },
      { id: "igw", icon: "igw", tone: "aws", label: "Internet gateway", sub: "0.0.0.0/0", x: 305, y: 150 }
    ],
    links: [
      { id: "l1", from: "ec2", to: "rt" },
      { id: "l2", from: "rt", to: "db" },
      { id: "l3", from: "rt", to: "igw" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Traffic for 10.0.3.25 matches the local route 10.0.0.0/16." },
      { link: "l2", dir: 1, kind: "req", text: "So it stays inside the VPC." },
      { link: "l1", dir: 1, kind: "req", text: "Traffic for 54.0.0.1 only matches 0.0.0.0/0." },
      { link: "l3", dir: 1, kind: "req", text: "So it goes to the internet gateway." }
    ]
  },
  "vpc-4": {
    title: "Public subnet: route to the internet gateway",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html",
    h: 200,
    groups: [{ id: "vpc", label: "VPC", x: 10, y: 20, w: 225, h: 165 }],
    nodes: [
      { id: "web", icon: "server", tone: "aws", label: "Web server", sub: "203.0.113.20", x: 70, y: 95 },
      { id: "igw", icon: "igw", tone: "aws", label: "Internet gateway", sub: "igw-0abc", x: 185, y: 95 },
      { id: "net", icon: "globe", label: "Internet", sub: "visitor", x: 310, y: 95 }
    ],
    links: [
      { id: "l1", from: "web", to: "igw" },
      { id: "l2", from: "igw", to: "net" }
    ],
    steps: [
      { link: "l2", dir: -1, kind: "req", text: "A visitor connects to the public IP 203.0.113.20." },
      { link: "l1", dir: -1, kind: "req", text: "The internet gateway passes it to the web server." },
      { link: "l1", dir: 1, kind: "reply", text: "The subnet's route 0.0.0.0/0 sends the reply to the gateway." },
      { link: "l2", dir: 1, kind: "reply", text: "The reply reaches the visitor." }
    ]
  },
  "vpc-5": {
    title: "Private subnet goes out through a NAT gateway",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html",
    h: 230,
    nodes: [
      { id: "app", icon: "server", tone: "aws", label: "App server", sub: "private subnet", x: 45, y: 60 },
      { id: "nat", icon: "switch", tone: "aws", label: "NAT gateway", sub: "public subnet", x: 165, y: 60 },
      { id: "igw", icon: "igw", tone: "aws", label: "Internet gateway", sub: "", x: 300, y: 60 },
      { id: "net", icon: "unknown", tone: "risk", label: "Stranger", sub: "on the internet", x: 300, y: 165 }
    ],
    links: [
      { id: "l1", from: "app", to: "nat" },
      { id: "l2", from: "nat", to: "igw" },
      { id: "l3", from: "net", to: "nat", gate: "NAT" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The app server asks for a software update." },
      { link: "l2", dir: 1, kind: "req", text: "The NAT gateway sends it out using its Elastic IP." },
      { link: "l1", dir: -1, kind: "reply", text: "The reply comes back to the app server." },
      { link: "l3", dir: 1, kind: "deny", stop: "gate", gate: "deny", text: "A stranger tries to start a connection in. It is refused." }
    ]
  },
  "vpc-6": {
    title: "What the default VPC already has",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html",
    h: 200,
    groups: [{ id: "vpc", label: "Default VPC", x: 10, y: 20, w: 225, h: 165 }],
    nodes: [
      { id: "s1", icon: "server", tone: "aws", label: "Subnet 1a", sub: "default", x: 70, y: 60 },
      { id: "s2", icon: "server", tone: "aws", label: "Subnet 1b", sub: "default", x: 70, y: 140 },
      { id: "igw", icon: "igw", tone: "aws", label: "Internet", sub: "gateway", x: 185, y: 100 },
      { id: "net", icon: "globe", label: "Internet", sub: "", x: 310, y: 100 }
    ],
    links: [
      { id: "l1", from: "s1", to: "igw" },
      { id: "l2", from: "s2", to: "igw" },
      { id: "l3", from: "igw", to: "net" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Default subnets already route all traffic to the internet gateway." },
      { link: "l3", dir: 1, kind: "req", text: "So instances with a public IP reach the internet on day one." },
      { link: "l3", dir: -1, kind: "reply", text: "Replies come straight back." }
    ]
  },
  // ---------------------------------------------------------------- Lesson 2
  "fw-1": {
    title: "Security group: allow list, replies automatic",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html",
    h: 220,
    nodes: [
      { id: "user", icon: "laptop", label: "Visitor", sub: "HTTPS 443", x: 55, y: 50 },
      { id: "ssh", icon: "unknown", tone: "risk", label: "Someone", sub: "SSH 22", x: 55, y: 155 },
      { id: "web", icon: "server", tone: "aws", label: "Web server", sub: "web-sg", x: 300, y: 100 }
    ],
    links: [
      { id: "l1", from: "user", to: "web", gate: "SG" },
      { id: "l2", from: "ssh", to: "web", gate: "SG" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", gate: "pass", text: "Port 443 is on the allow list, so it gets in." },
      { link: "l1", dir: -1, kind: "reply", text: "The reply goes out with no outbound rule needed: stateful." },
      { link: "l2", dir: 1, kind: "deny", stop: "gate", gate: "deny", text: "Port 22 isn't allowed, so it is dropped." }
    ]
  },
  "fw-2": {
    title: "The database trusts the app tier's group",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html",
    h: 220,
    nodes: [
      { id: "app", icon: "server", tone: "aws", label: "App server", sub: "in app-sg", x: 55, y: 50 },
      { id: "other", icon: "server", label: "Other server", sub: "not in app-sg", x: 55, y: 155 },
      { id: "db", icon: "database", tone: "aws", label: "Database", sub: "db-sg", x: 300, y: 100 }
    ],
    links: [
      { id: "l1", from: "app", to: "db", gate: "db-sg" },
      { id: "l2", from: "other", to: "db", gate: "db-sg" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", gate: "pass", text: "Source is in app-sg, so TCP 3306 is allowed." },
      { link: "l1", dir: -1, kind: "reply", text: "Query results come back." },
      { link: "l2", dir: 1, kind: "deny", stop: "gate", gate: "deny", text: "Same VPC, but not in app-sg, so it's dropped." }
    ]
  },
  "fw-3": {
    title: "NACL reads its rules in number order",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html",
    h: 220,
    groups: [{ id: "sub", label: "Public subnet", x: 205, y: 20, w: 145, h: 165 }],
    nodes: [
      { id: "bad", icon: "unknown", tone: "risk", label: "192.0.2.50", sub: "rule 90 deny", x: 55, y: 50 },
      { id: "good", icon: "laptop", label: "203.0.113.9", sub: "rule 100 allow", x: 55, y: 155 },
      { id: "web", icon: "server", tone: "aws", label: "Web server", sub: "", x: 278, y: 100 }
    ],
    links: [
      { id: "l1", from: "bad", to: "web", gate: "NACL" },
      { id: "l2", from: "good", to: "web", gate: "NACL" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "deny", stop: "gate", gate: "deny", text: "Rule 90 matches first: deny. Checking stops there." },
      { link: "l2", dir: 1, kind: "req", gate: "pass", text: "No match at 90, rule 100 allows it in." },
      { link: "l2", dir: -1, kind: "reply", text: "Stateless: the reply only gets out because an outbound rule allows it." }
    ]
  },
  "fw-4": {
    title: "Two checks on the way in",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html",
    h: 150,
    nodes: [
      { id: "user", icon: "laptop", label: "Visitor", sub: "HTTPS", x: 45, y: 60 },
      { id: "edge", icon: "switch", tone: "aws", label: "Subnet edge", sub: "NACL", x: 180, y: 60 },
      { id: "web", icon: "server", tone: "aws", label: "Web server", sub: "web-sg", x: 315, y: 60 }
    ],
    links: [
      { id: "l1", from: "user", to: "edge", gate: "NACL" },
      { id: "l2", from: "edge", to: "web", gate: "SG" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", gate: "pass", text: "The NACL checks the subnet's numbered rules." },
      { link: "l2", dir: 1, kind: "req", gate: "pass", text: "The security group checks the instance's allow list." },
      { link: "l2", dir: -1, kind: "reply", text: "The security group lets the reply out automatically." },
      { link: "l1", dir: -1, kind: "reply", text: "The NACL needs its own outbound rule for the reply." }
    ]
  },
  "fw-5": {
    title: "Flow logs record traffic outside its path",
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html",
    h: 220,
    nodes: [
      { id: "eni", icon: "server", tone: "aws", label: "Network interface", sub: "in the VPC", x: 70, y: 60 },
      { id: "fl", icon: "logs", tone: "aws", label: "Flow log", sub: "IP traffic info", x: 220, y: 60 },
      { id: "s3", icon: "bucket", tone: "aws", label: "Amazon S3", sub: "or CloudWatch Logs", x: 220, y: 160 },
      { id: "net", icon: "globe", label: "Traffic", sub: "keeps flowing", x: 70, y: 160 }
    ],
    links: [
      { id: "l1", from: "eni", to: "fl" },
      { id: "l2", from: "fl", to: "s3" },
      { id: "l3", from: "net", to: "eni" }
    ],
    steps: [
      { link: "l3", dir: 1, kind: "req", text: "Traffic reaches the interface at full speed." },
      { link: "l1", dir: 1, kind: "req", text: "Details of that IP traffic are captured on the side." },
      { link: "l2", dir: 1, kind: "req", text: "Records are published to S3, CloudWatch Logs or Firehose." }
    ]
  },
  // ---------------------------------------------------------------- Lesson 3
  "con-1": {
    title: "Gateway endpoint: S3 without a NAT gateway",
    source: "https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html",
    h: 200,
    groups: [{ id: "vpc", label: "Private subnet", x: 10, y: 20, w: 120, h: 165 }],
    nodes: [
      { id: "app", icon: "server", tone: "aws", label: "App", sub: "no internet", x: 70, y: 95 },
      { id: "ep", icon: "router", tone: "aws", label: "Gateway endpoint", sub: "route: S3 list", x: 190, y: 95 },
      { id: "s3", icon: "bucket", tone: "aws", label: "Amazon S3", sub: "same Region", x: 310, y: 95 }
    ],
    links: [
      { id: "l1", from: "app", to: "ep" },
      { id: "l2", from: "ep", to: "s3" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The route table sends S3's prefix list to the endpoint." },
      { link: "l2", dir: 1, kind: "req", text: "The request reaches S3 privately, at no extra charge." },
      { link: "l2", dir: -1, kind: "reply", text: "The object comes back." },
      { link: "l1", dir: -1, kind: "reply", text: "No NAT gateway or internet gateway used." }
    ]
  },
  "con-2": {
    title: "Interface endpoint: a private IP for the service",
    source: "https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html",
    h: 200,
    groups: [{ id: "sub", label: "Subnet 10.0.3.0/24", x: 10, y: 20, w: 225, h: 165 }],
    nodes: [
      { id: "app", icon: "server", tone: "aws", label: "App", sub: "10.0.3.10", x: 65, y: 95 },
      { id: "eni", icon: "switch", tone: "aws", label: "Endpoint ENI", sub: "10.0.3.77", x: 180, y: 95 },
      { id: "svc", icon: "key", tone: "aws", label: "Secrets Manager", sub: "via PrivateLink", x: 310, y: 95 }
    ],
    links: [
      { id: "l1", from: "app", to: "eni" },
      { id: "l2", from: "eni", to: "svc" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Private DNS resolves the service name to 10.0.3.77." },
      { link: "l2", dir: 1, kind: "req", text: "Traffic stays on the AWS network." },
      { link: "l2", dir: -1, kind: "reply", text: "The secret comes back." },
      { link: "l1", dir: -1, kind: "reply", text: "Billed per hour per AZ and per GB." }
    ]
  },
  "con-3": {
    title: "Peering is one bridge, not a network",
    source: "https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html",
    h: 210,
    nodes: [
      { id: "a", icon: "cloud", tone: "aws", label: "VPC A", sub: "10.0.0.0/16", x: 180, y: 50 },
      { id: "b", icon: "cloud", tone: "aws", label: "VPC B", sub: "10.1.0.0/16", x: 55, y: 150 },
      { id: "c", icon: "cloud", tone: "aws", label: "VPC C", sub: "10.2.0.0/16", x: 305, y: 150 }
    ],
    links: [
      { id: "ab", from: "b", to: "a" },
      { id: "ac", from: "a", to: "c" },
      { id: "bc", from: "b", to: "c", quiet: true }
    ],
    steps: [
      { link: "ab", dir: 1, kind: "req", text: "B reaches A over their peering connection." },
      { link: "ab", dir: -1, kind: "reply", text: "A replies." },
      { link: "ac", dir: 1, kind: "deny", text: "B can't pass through A to reach C: not transitive." }
    ]
  },
  "con-4": {
    title: "Transit Gateway: one hub for many networks",
    source: "https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html",
    h: 220,
    nodes: [
      { id: "tgw", icon: "router", tone: "aws", label: "Transit gateway", sub: "hub", x: 180, y: 100 },
      { id: "v1", icon: "cloud", tone: "aws", label: "VPC 1", sub: "", x: 50, y: 40 },
      { id: "v2", icon: "cloud", tone: "aws", label: "VPC 2", sub: "", x: 310, y: 40 },
      { id: "v3", icon: "cloud", tone: "aws", label: "VPC 3", sub: "", x: 50, y: 160 },
      { id: "dc", icon: "laptop", label: "Office", sub: "VPN", x: 310, y: 160 }
    ],
    links: [
      { id: "l1", from: "v1", to: "tgw" },
      { id: "l2", from: "v2", to: "tgw" },
      { id: "l3", from: "v3", to: "tgw" },
      { id: "l4", from: "dc", to: "tgw" }
    ],
    steps: [
      { link: "l3", dir: 1, kind: "req", text: "VPC 3 sends traffic for the office to the hub." },
      { link: "l4", dir: -1, kind: "req", text: "The hub's route table sends it to the VPN attachment." },
      { link: "l4", dir: 1, kind: "reply", text: "The office replies through the hub." },
      { link: "l3", dir: -1, kind: "reply", text: "Each network attached once, and all can reach each other." }
    ]
  }
});
})();
