// Day 3 animated scenes, keyed by flowchart node id (see data/day3.js).
// Same format as data/day1-scenes.js: nodes, groups, links, steps or caption.
// Every path below was checked against the AWS documentation page in `source`.
(function () {
window.SCENES = window.SCENES || {};
Object.assign(window.SCENES, {
  // ---------------------------------------------------------------- Lesson 1
  "ec2-1": {
    title: "One AMI, many identical servers",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html",
    h: 230,
    nodes: [
      { id: "ami", icon: "cert", tone: "aws", label: "AMI", sub: "ami-0abc1234", x: 55, y: 100 },
      { id: "i1", icon: "server", tone: "aws", label: "Web 1", sub: "", x: 290, y: 35 },
      { id: "i2", icon: "server", tone: "aws", label: "Web 2", sub: "", x: 290, y: 105 },
      { id: "i3", icon: "server", tone: "aws", label: "Web 3", sub: "", x: 290, y: 175 }
    ],
    links: [
      { id: "l1", from: "ami", to: "i1" },
      { id: "l2", from: "ami", to: "i2" },
      { id: "l3", from: "ami", to: "i3" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Launch from the AMI: same OS, same app." },
      { link: "l2", dir: 1, kind: "req", text: "Launch again: an identical second server." },
      { link: "l3", dir: 1, kind: "req", text: "And a third. Copy the AMI first to use it in another Region." }
    ]
  },
  "ec2-2": {
    title: "Reading an instance type name",
    source: "https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html",
    h: 150,
    nodes: [
      { id: "m", icon: "server", tone: "aws", label: "m", sub: "series", x: 45, y: 55 },
      { id: "g7", icon: "info", tone: "aws", label: "7", sub: "generation", x: 135, y: 55 },
      { id: "g", icon: "params", tone: "aws", label: "g", sub: "Graviton", x: 225, y: 55 },
      { id: "sz", icon: "portal", tone: "aws", label: "xlarge", sub: "size", x: 315, y: 55 }
    ],
    links: [
      { id: "l1", from: "m", to: "g7", quiet: true },
      { id: "l2", from: "g7", to: "g", quiet: true },
      { id: "l3", from: "g", to: "sz", quiet: true }
    ],
    caption: "m7g.xlarge reads as: general purpose series, 7th generation, AWS Graviton option, xlarge size."
  },
  "ec2-3": {
    title: "Same server, different ways to pay",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html",
    h: 210,
    nodes: [
      { id: "od", icon: "laptop", label: "On-Demand", sub: "per second", x: 55, y: 45 },
      { id: "sp", icon: "policy", label: "Savings Plan", sub: "USD/hour, 1-3 yrs", x: 55, y: 150 },
      { id: "ec2", icon: "server", tone: "aws", label: "EC2 instance", sub: "m7g.xlarge", x: 290, y: 100 }
    ],
    links: [
      { id: "l1", from: "od", to: "ec2" },
      { id: "l2", from: "sp", to: "ec2" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "On-Demand: no commitment, billed by the second." },
      { link: "l2", dir: 1, kind: "req", text: "Savings Plan: commit to steady spend and pay less." },
      { link: "l2", dir: -1, kind: "reply", text: "Reserved Instances do the same for a fixed configuration." }
    ]
  },
  "ec2-4": {
    title: "Spot: cheap, with a two-minute warning",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html",
    h: 150,
    nodes: [
      { id: "ec2", icon: "tower", tone: "aws", label: "Amazon EC2", sub: "spare capacity", x: 55, y: 60 },
      { id: "spot", icon: "server", tone: "warn", label: "Spot Instance", sub: "batch job", x: 300, y: 60 }
    ],
    links: [{ id: "l1", from: "ec2", to: "spot" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Your batch job runs on spare capacity at a discount." },
      { link: "l1", dir: 1, kind: "deny", text: "EC2 needs the capacity back: two-minute interruption notice." },
      { link: "l1", dir: -1, kind: "reply", text: "The job saves a checkpoint and resumes later." }
    ]
  },
  "ec2-5": {
    title: "A physical host that is only yours",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html",
    h: 200,
    groups: [{ id: "host", label: "Dedicated Host (your hardware)", x: 120, y: 20, w: 230, h: 165 }],
    nodes: [
      { id: "lic", icon: "cert", label: "Your licenses", sub: "per core", x: 50, y: 100 },
      { id: "i1", icon: "server", tone: "aws", label: "Instance", sub: "", x: 190, y: 100 },
      { id: "i2", icon: "server", tone: "aws", label: "Instance", sub: "", x: 290, y: 100 }
    ],
    links: [{ id: "l1", from: "lic", to: "host" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Per-socket or per-core licenses apply to the host you pay for." }
    ]
  },
  "ec2-6": {
    title: "Three placement strategies",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html",
    h: 190,
    groups: [
      { id: "cl", label: "Cluster", x: 8, y: 20, w: 110, h: 155 },
      { id: "pa", label: "Partition", x: 125, y: 20, w: 110, h: 155 },
      { id: "spr", label: "Spread", x: 242, y: 20, w: 110, h: 155 }
    ],
    nodes: [
      { id: "c1", icon: "server", tone: "aws", label: "Close", sub: "one AZ", x: 63, y: 90 },
      { id: "p1", icon: "portal", tone: "aws", label: "Racks", sub: "kept apart", x: 180, y: 90 },
      { id: "s1", icon: "shield", tone: "aws", label: "7 per AZ", sub: "distinct hw", x: 297, y: 90 }
    ],
    links: [],
    caption: "Cluster for low latency in one AZ. Partition for HDFS, HBase, Cassandra. Spread for a few critical instances."
  },
  // ---------------------------------------------------------------- Lesson 2
  "stor-1": {
    title: "EBS volume and instance share one AZ",
    source: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html",
    h: 200,
    groups: [
      { id: "az1", label: "AZ 1a", x: 10, y: 20, w: 200, h: 165 },
      { id: "az2", label: "AZ 1b", x: 220, y: 20, w: 130, h: 165 }
    ],
    nodes: [
      { id: "ec2", icon: "server", tone: "aws", label: "Instance", sub: "i-0bb22", x: 60, y: 95 },
      { id: "vol", icon: "database", tone: "aws", label: "EBS volume", sub: "vol-0aa11", x: 160, y: 95 },
      { id: "ec2b", icon: "server", label: "Instance", sub: "in 1b", x: 285, y: 95 }
    ],
    links: [
      { id: "l1", from: "ec2", to: "vol" },
      { id: "l2", from: "vol", to: "ec2b", gate: "AZ" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "The instance writes data to its volume in the same AZ." },
      { link: "l1", dir: -1, kind: "reply", text: "The data stays even if the instance stops." },
      { link: "l2", dir: 1, kind: "deny", stop: "gate", gate: "deny", text: "It can't attach to an instance in another AZ." }
    ]
  },
  "stor-2": {
    title: "Pick the volume type by the job",
    source: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html",
    h: 150,
    nodes: [
      { id: "gp", icon: "database", tone: "aws", label: "gp3", sub: "boot, general", x: 45, y: 55 },
      { id: "io", icon: "database", tone: "aws", label: "io2", sub: "busy database", x: 135, y: 55 },
      { id: "st", icon: "database", tone: "warn", label: "st1", sub: "big data, logs", x: 225, y: 55 },
      { id: "sc", icon: "database", tone: "warn", label: "sc1", sub: "cold, cheapest", x: 315, y: 55 }
    ],
    links: [],
    caption: "SSD: gp3 and io2 (both can boot). HDD: st1 and sc1, for throughput, and neither can be a boot volume."
  },
  "stor-3": {
    title: "Snapshot, then restore anywhere",
    source: "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html",
    h: 230,
    nodes: [
      { id: "vol", icon: "database", tone: "aws", label: "Volume", sub: "AZ 1a", x: 50, y: 60 },
      { id: "snap", icon: "bucket", tone: "aws", label: "Snapshot", sub: "stored in S3", x: 180, y: 60 },
      { id: "vol2", icon: "database", tone: "aws", label: "New volume", sub: "AZ 1b", x: 310, y: 60 },
      { id: "dr", icon: "globe", tone: "aws", label: "Copy", sub: "other Region", x: 180, y: 165 }
    ],
    links: [
      { id: "l1", from: "vol", to: "snap" },
      { id: "l2", from: "snap", to: "vol2" },
      { id: "l3", from: "snap", to: "dr" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Snapshot saves only the blocks that changed." },
      { link: "l2", dir: 1, kind: "req", text: "Restore it as a new volume in any AZ of the Region." },
      { link: "l3", dir: 1, kind: "req", text: "Copy it to another Region for disaster recovery." }
    ]
  },
  "stor-4": {
    title: "Instance store is wiped on stop",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html",
    h: 150,
    nodes: [
      { id: "ec2", icon: "server", tone: "aws", label: "Instance", sub: "running", x: 55, y: 60 },
      { id: "disk", icon: "hsm", tone: "warn", label: "Instance store", sub: "host disk", x: 300, y: 60 }
    ],
    links: [{ id: "l1", from: "ec2", to: "disk" }],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Fast cache writes go to the host's own disk." },
      { link: "l1", dir: -1, kind: "reply", text: "After a reboot the data is still there." },
      { link: "l1", dir: 1, kind: "deny", text: "Stop, hibernate or terminate: the data is erased." }
    ]
  },
  "stor-5": {
    title: "One EFS file system, many servers",
    source: "https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html",
    h: 230,
    nodes: [
      { id: "efs", icon: "portal", tone: "aws", label: "Amazon EFS", sub: "shared files", x: 180, y: 105 },
      { id: "a", icon: "server", tone: "aws", label: "Web 1", sub: "AZ 1a", x: 50, y: 40 },
      { id: "b", icon: "server", tone: "aws", label: "Web 2", sub: "AZ 1b", x: 310, y: 40 },
      { id: "c", icon: "server", tone: "aws", label: "Web 3", sub: "AZ 1c", x: 50, y: 165 }
    ],
    links: [
      { id: "l1", from: "a", to: "efs" },
      { id: "l2", from: "b", to: "efs" },
      { id: "l3", from: "c", to: "efs" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Web 1 saves an uploaded image over NFS." },
      { link: "l2", dir: -1, kind: "reply", text: "Web 2 in another AZ reads the same file." },
      { link: "l3", dir: -1, kind: "reply", text: "So does Web 3, through its own AZ's mount target." }
    ]
  },
  // ---------------------------------------------------------------- Lesson 3
  "scale-1": {
    title: "The load balancer skips unhealthy targets",
    source: "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html",
    h: 220,
    nodes: [
      { id: "user", icon: "laptop", label: "Visitor", sub: "", x: 45, y: 100 },
      { id: "lb", icon: "lb", tone: "aws", label: "Load balancer", sub: "web-lb", x: 165, y: 100 },
      { id: "a", icon: "server", tone: "aws", label: "Healthy", sub: "AZ 1a", x: 305, y: 40 },
      { id: "b", icon: "server", tone: "risk", label: "Unhealthy", sub: "AZ 1b", x: 305, y: 160 }
    ],
    links: [
      { id: "l1", from: "user", to: "lb" },
      { id: "l2", from: "lb", to: "a" },
      { id: "l3", from: "lb", to: "b", gate: "Health" }
    ],
    steps: [
      { link: "l3", dir: 1, kind: "deny", stop: "gate", gate: "deny", text: "Health check fails, so this target gets no traffic." },
      { link: "l1", dir: 1, kind: "req", text: "A visitor's request arrives." },
      { link: "l2", dir: 1, kind: "req", text: "It goes to the healthy target." },
      { link: "l1", dir: -1, kind: "reply", text: "The visitor never notices the broken server." }
    ]
  },
  "scale-2": {
    title: "ALB routes by URL path",
    source: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html",
    h: 220,
    nodes: [
      { id: "user", icon: "laptop", label: "Shopper", sub: "", x: 45, y: 100 },
      { id: "alb", icon: "lb", tone: "aws", label: "ALB", sub: "layer 7 rules", x: 165, y: 100 },
      { id: "api", icon: "server", tone: "aws", label: "api-tg", sub: "/api/*", x: 305, y: 40 },
      { id: "img", icon: "server", tone: "aws", label: "img-tg", sub: "/images/*", x: 305, y: 160 }
    ],
    links: [
      { id: "l1", from: "user", to: "alb" },
      { id: "l2", from: "alb", to: "api" },
      { id: "l3", from: "alb", to: "img" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "GET /api/cart arrives." },
      { link: "l2", dir: 1, kind: "req", text: "The path rule sends it to api-tg." },
      { link: "l1", dir: 1, kind: "req", text: "GET /images/shoe.jpg arrives." },
      { link: "l3", dir: 1, kind: "req", text: "The path rule sends it to img-tg." }
    ]
  },
  "scale-3": {
    title: "NLB: fixed IP, huge volume",
    source: "https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html",
    h: 220,
    nodes: [
      { id: "p", icon: "unknown", label: "Partner", sub: "allow-lists the IP", x: 45, y: 100 },
      { id: "nlb", icon: "lb", tone: "aws", label: "NLB", sub: "203.0.113.30", x: 175, y: 100 },
      { id: "a", icon: "server", tone: "aws", label: "Game server", sub: "UDP", x: 305, y: 40 },
      { id: "b", icon: "server", tone: "aws", label: "Game server", sub: "UDP", x: 305, y: 160 }
    ],
    links: [
      { id: "l1", from: "p", to: "nlb" },
      { id: "l2", from: "nlb", to: "a" },
      { id: "l3", from: "nlb", to: "b" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Traffic always goes to the same static IP." },
      { link: "l2", dir: 1, kind: "req", text: "Layer 4: the NLB forwards without reading the content." },
      { link: "l3", dir: 1, kind: "req", text: "Millions of requests per second can be spread out." }
    ]
  },
  "scale-4": {
    title: "GWLB sends traffic through firewalls first",
    source: "https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html",
    h: 230,
    nodes: [
      { id: "net", icon: "globe", label: "Internet", sub: "", x: 45, y: 60 },
      { id: "gw", icon: "lb", tone: "aws", label: "GWLB", sub: "GENEVE 6081", x: 175, y: 60 },
      { id: "fw", icon: "shield", tone: "warn", label: "Firewall", sub: "appliance fleet", x: 175, y: 165 },
      { id: "app", icon: "server", tone: "aws", label: "App", sub: "", x: 310, y: 60 }
    ],
    links: [
      { id: "l1", from: "net", to: "gw" },
      { id: "l2", from: "gw", to: "fw" },
      { id: "l3", from: "gw", to: "app" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Incoming traffic reaches the Gateway Load Balancer." },
      { link: "l2", dir: 1, kind: "req", text: "It is sent to a firewall appliance for inspection." },
      { link: "l2", dir: -1, kind: "reply", text: "The appliance passes it back." },
      { link: "l3", dir: 1, kind: "req", text: "Only inspected traffic goes on to the app." }
    ]
  },
  "scale-5": {
    title: "Auto Scaling replaces a broken instance",
    source: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
    h: 210,
    groups: [{ id: "asg", label: "web-asg: min 2, desired 3, max 6", x: 110, y: 20, w: 240, h: 165 }],
    nodes: [
      { id: "lt", icon: "policy", label: "Launch template", sub: "web-lt", x: 50, y: 100 },
      { id: "a", icon: "server", tone: "aws", label: "Web 1", sub: "", x: 170, y: 70 },
      { id: "b", icon: "server", tone: "aws", label: "Web 2", sub: "", x: 290, y: 70 },
      { id: "c", icon: "server", tone: "risk", label: "Web 3", sub: "impaired", x: 230, y: 145 }
    ],
    links: [{ id: "l1", from: "lt", to: "c" }],
    steps: [
      { link: "l1", dir: -1, kind: "deny", text: "Web 3 fails its health check and is terminated." },
      { link: "l1", dir: 1, kind: "req", text: "A replacement launches from the template, back to 3." }
    ]
  },
  "scale-6": {
    title: "Target tracking works like a thermostat",
    source: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html",
    h: 150,
    nodes: [
      { id: "cw", icon: "logs", tone: "aws", label: "CPU metric", sub: "average 75%", x: 55, y: 60 },
      { id: "pol", icon: "params", tone: "aws", label: "Policy", sub: "target 50%", x: 180, y: 60 },
      { id: "asg", icon: "server", tone: "aws", label: "Auto Scaling group", sub: "", x: 305, y: 60 }
    ],
    links: [
      { id: "l1", from: "cw", to: "pol" },
      { id: "l2", from: "pol", to: "asg" }
    ],
    steps: [
      { link: "l1", dir: 1, kind: "req", text: "Average CPU climbs above the 50% target." },
      { link: "l2", dir: 1, kind: "req", text: "The policy adds instances." },
      { link: "l2", dir: -1, kind: "reply", text: "More instances share the load, so CPU falls back toward 50%." }
    ]
  }
});
})();
