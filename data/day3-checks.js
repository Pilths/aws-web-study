// Day 3 quick checks: two short questions after each concept, keyed by node id.
// Every answer comes from the docs-checked text of that concept in data/day3.js.
(function () {
window.CHECKS = window.CHECKS || {};
Object.assign(window.CHECKS, {
  "ec2-1": [
    { q: "Your AMI is in ap-southeast-1. You want to launch it in eu-west-1. What first?",
      options: [
        { text: "Copy the AMI to eu-west-1", correct: true, why: "Right. An AMI belongs to one Region." },
        { text: "Nothing, launch it directly", correct: false, why: "AMIs are Region-specific." },
        { text: "Rebuild the server by hand there", correct: false, why: "Not needed. Copy the AMI." }
      ] },
    { q: "You need 20 identical web servers, fast. What fits?",
      options: [
        { text: "Install each server by hand", correct: false, why: "Slow, and they may not end up identical." },
        { text: "Build a custom AMI and launch from it", correct: true, why: "Right. One AMI, many identical instances." },
        { text: "Pick a bigger instance type", correct: false, why: "Size doesn't give you identical copies." }
      ] }
  ],
  "ec2-2": [
    { q: "In r7g.large, what does the r mean?",
      options: [
        { text: "Reserved Instance", correct: false, why: "The name says nothing about how you pay." },
        { text: "Region", correct: false, why: "The type name doesn't include the Region." },
        { text: "Memory optimized", correct: true, why: "Right." }
      ] },
    { q: "A memory-hungry database needs a server. Which family fits best?",
      options: [
        { text: "r (memory optimized)", correct: true, why: "Right." },
        { text: "c (compute optimized)", correct: false, why: "That favours CPU, not memory." },
        { text: "t (burstable)", correct: false, why: "Burstable types suit light, spiky work." }
      ] }
  ],
  "ec2-3": [
    { q: "A steady app runs 24/7 at the same size for the next 3 years. Cheapest fit?",
      options: [
        { text: "On-Demand", correct: false, why: "It works, but you pay full price with no commitment." },
        { text: "Savings Plans or Reserved Instances", correct: true, why: "Right. Commit for 1 or 3 years and pay less." },
        { text: "Spot", correct: false, why: "Spot can be interrupted." }
      ] },
    { q: "You want to commit to $10 per hour of spend, not to one instance type. What fits?",
      options: [
        { text: "Reserved Instances", correct: false, why: "Those commit to a configuration, like type and Region." },
        { text: "Capacity Reservations", correct: false, why: "Those reserve capacity in one AZ." },
        { text: "Savings Plans", correct: true, why: "Right. They commit to spend in USD per hour." }
      ] }
  ],
  "ec2-4": [
    { q: "A batch job processes images and can restart if stopped. Lowest cost?",
      options: [
        { text: "Spot Instances", correct: true, why: "Right. Cheap spare capacity for work that can be interrupted." },
        { text: "Dedicated Hosts", correct: false, why: "Those are for licensing needs, not low cost." },
        { text: "On-Demand", correct: false, why: "It works, but costs more than Spot." }
      ] },
    { q: "How much warning do you get before a Spot Instance is interrupted?",
      options: [
        { text: "Thirty seconds", correct: false, why: "The notice comes two minutes before." },
        { text: "Two minutes", correct: true, why: "Right." },
        { text: "None", correct: false, why: "EC2 sends a two-minute notice." }
      ] }
  ],
  "ec2-5": [
    { q: "You want to reuse per-core Windows Server licenses. What fits?",
      options: [
        { text: "Dedicated Instances", correct: false, why: "They avoid sharing hardware, but the license clue points to Dedicated Hosts." },
        { text: "Spot Instances", correct: false, why: "Spot is about price, not licenses." },
        { text: "Dedicated Host", correct: true, why: "Right. A whole physical server for server-bound licenses." }
      ] },
    { q: "What do Dedicated Hosts and Dedicated Instances have in common?",
      options: [
        { text: "Your instances run on hardware dedicated to you", correct: true, why: "Right." },
        { text: "They're both cheaper than Spot", correct: false, why: "Neither is about being cheapest." },
        { text: "Both let you choose the physical server", correct: false, why: "Only Dedicated Hosts give you a physical host." }
      ] }
  ],
  "ec2-6": [
    { q: "An HPC job needs the lowest latency between nodes. Which placement group?",
      options: [
        { text: "Spread", correct: false, why: "Spread keeps instances apart." },
        { text: "Cluster", correct: true, why: "Right. Packed close together in one AZ." },
        { text: "Partition", correct: false, why: "Partition keeps racks apart for big distributed systems." }
      ] },
    { q: "You run a large Cassandra cluster. Which placement group?",
      options: [
        { text: "Cluster", correct: false, why: "Cluster puts everything close together in one AZ." },
        { text: "Spread", correct: false, why: "Spread is for a few critical instances, at most seven running per AZ." },
        { text: "Partition", correct: true, why: "Right. Groups of instances on separate racks." }
      ] }
  ],
  "stor-1": [
    { q: "You need an EBS volume's data in another AZ. How?",
      options: [
        { text: "Take a snapshot, then create a new volume from it in that AZ", correct: true, why: "Right." },
        { text: "Detach it and attach it to an instance in the other AZ", correct: false, why: "A volume only attaches in its own AZ." },
        { text: "Change the volume's AZ setting", correct: false, why: "A volume attaches only in its own AZ. Move the data with a snapshot." }
      ] },
    { q: "An instance stops. What happens to its EBS data volume?",
      options: [
        { text: "The data is lost", correct: false, why: "That's instance store, not EBS." },
        { text: "The data is kept", correct: true, why: "Right. EBS persists independently of the instance." },
        { text: "It moves to S3", correct: false, why: "It stays on the volume." }
      ] }
  ],
  "stor-2": [
    { q: "A busy database needs steady, high IOPS. Which volume type?",
      options: [
        { text: "st1", correct: false, why: "st1 is for throughput on big streaming data." },
        { text: "sc1", correct: false, why: "sc1 is for cold, rarely used data." },
        { text: "io2 (Provisioned IOPS SSD)", correct: true, why: "Right." }
      ] },
    { q: "Can st1 be a boot volume?",
      options: [
        { text: "No, a boot volume must be SSD", correct: true, why: "Right." },
        { text: "Yes", correct: false, why: "HDD types can't be boot volumes." },
        { text: "Yes, if it's large enough", correct: false, why: "Size doesn't matter. It must be SSD." }
      ] }
  ],
  "stor-3": [
    { q: "You need a disaster recovery copy of your EBS data in another Region. What fits?",
      options: [
        { text: "Multi-Attach the volume", correct: false, why: "Multi-Attach works within one AZ." },
        { text: "Copy EBS snapshots to that Region", correct: true, why: "Right." },
        { text: "Instance store", correct: false, why: "Instance store data is temporary." }
      ] },
    { q: "What does each new EBS snapshot save?",
      options: [
        { text: "The whole volume every time", correct: false, why: "Snapshots are incremental." },
        { text: "Only the boot files", correct: false, why: "It covers the whole volume's changed blocks." },
        { text: "Only the blocks that changed", correct: true, why: "Right. Snapshots are incremental." }
      ] }
  ],
  "stor-4": [
    { q: "An instance reboots. What happens to its instance store data?",
      options: [
        { text: "It survives", correct: true, why: "Right. Stop, hibernate or terminate erases it, not a reboot." },
        { text: "It's erased", correct: false, why: "A reboot keeps it." },
        { text: "It moves to EBS", correct: false, why: "Instance store data stays on the host." }
      ] },
    { q: "Should you keep your order database on instance store?",
      options: [
        { text: "Yes, because it's fast", correct: false, why: "Fast, but the data doesn't survive a stop." },
        { text: "No, stopping the instance erases it", correct: true, why: "Right. Use it for caches and scratch data." },
        { text: "Yes, if you never reboot", correct: false, why: "Reboots are fine. Stops erase it." }
      ] }
  ],
  "stor-5": [
    { q: "Linux web servers in three AZs need the same files. What fits?",
      options: [
        { text: "One EBS volume", correct: false, why: "An EBS volume stays in one AZ." },
        { text: "Instance store", correct: false, why: "It's on one host and temporary." },
        { text: "Amazon EFS", correct: true, why: "Right. Shared file storage across AZs." }
      ] },
    { q: "Which protocol does EFS use?",
      options: [
        { text: "NFS", correct: true, why: "Right. NFSv4.0 and NFSv4.1." },
        { text: "SMB", correct: false, why: "EFS uses NFS, and it isn't supported on Windows instances." },
        { text: "FTP", correct: false, why: "EFS uses NFS." }
      ] }
  ],
  "scale-1": [
    { q: "Targets are registered in AZ 1c, but they get no traffic. Likely cause?",
      options: [
        { text: "The targets need public IPs", correct: false, why: "The load balancer reaches them privately." },
        { text: "AZ 1c isn't enabled on the load balancer", correct: true, why: "Right. The AZ must be enabled too." },
        { text: "Load balancers only use one AZ", correct: false, why: "They can use several AZs." }
      ] },
    { q: "Does a load balancer send traffic to an unhealthy target?",
      options: [
        { text: "Yes, it rotates through all of them", correct: false, why: "It skips targets that fail health checks." },
        { text: "Yes, until you remove it by hand", correct: false, why: "It stops on its own when the health check fails." },
        { text: "No, only to healthy targets", correct: true, why: "Right." }
      ] }
  ],
  "scale-2": [
    { q: "Send /api/* to one target group and /images/* to another. What fits?",
      options: [
        { text: "Application Load Balancer", correct: true, why: "Right. Path-based routing at layer 7." },
        { text: "Network Load Balancer", correct: false, why: "NLB works at layer 4 and doesn't read paths." },
        { text: "Gateway Load Balancer", correct: false, why: "GWLB is for virtual appliances." }
      ] },
    { q: "Can an ALB send requests to a Lambda function?",
      options: [
        { text: "No", correct: false, why: "Lambda is a supported target type." },
        { text: "Yes", correct: true, why: "Right. Lambda functions can be targets." },
        { text: "Only through an NLB", correct: false, why: "The ALB targets Lambda directly." }
      ] }
  ],
  "scale-3": [
    { q: "A UDP game server needs a fixed IP that partners can allow-list. What fits?",
      options: [
        { text: "Application Load Balancer", correct: false, why: "ALB doesn't fit UDP or a fixed IP." },
        { text: "Gateway Load Balancer", correct: false, why: "GWLB is for appliances like firewalls." },
        { text: "Network Load Balancer", correct: true, why: "Right. Static IP per AZ, TCP and UDP." }
      ] },
    { q: "At which layer does a Network Load Balancer work?",
      options: [
        { text: "Layer 4", correct: true, why: "Right." },
        { text: "Layer 7", correct: false, why: "That's ALB." },
        { text: "Layer 3", correct: false, why: "That's GWLB." }
      ] }
  ],
  "scale-4": [
    { q: "All incoming traffic must pass a fleet of third-party firewalls first. What fits?",
      options: [
        { text: "Application Load Balancer", correct: false, why: "ALB spreads web requests, not appliance traffic." },
        { text: "Gateway Load Balancer", correct: true, why: "Right. Built for inline virtual appliances." },
        { text: "Network Load Balancer", correct: false, why: "NLB spreads layer 4 traffic, not appliance chains." }
      ] },
    { q: "How does a GWLB exchange traffic with its appliances?",
      options: [
        { text: "HTTP on port 80", correct: false, why: "GWLB uses GENEVE on 6081." },
        { text: "SSH on port 22", correct: false, why: "GWLB uses GENEVE on 6081." },
        { text: "GENEVE on port 6081", correct: true, why: "Right." }
      ] }
  ],
  "scale-5": [
    { q: "An Auto Scaling group has min 2, desired 4, max 10. One instance fails its health check. What happens?",
      options: [
        { text: "It's replaced, back to 4", correct: true, why: "Right. The group keeps the desired number running." },
        { text: "It stays at 3", correct: false, why: "The group replaces impaired instances." },
        { text: "It scales out to 10", correct: false, why: "Max is only a ceiling." }
      ] },
    { q: "What's the difference between desired and maximum?",
      options: [
        { text: "They're the same thing", correct: false, why: "Desired can be below the maximum." },
        { text: "Desired is how many run now. Maximum is the ceiling", correct: true, why: "Right." },
        { text: "Desired is the ceiling. Maximum is how many run now", correct: false, why: "It's the other way round." }
      ] }
  ],
  "scale-6": [
    { q: "You want average CPU to stay near 50%, the simplest way. Which policy?",
      options: [
        { text: "Scheduled scaling", correct: false, why: "That acts at set times, not on a metric." },
        { text: "Simple scaling", correct: false, why: "It works, but you set the alarms yourself and it waits for cooldowns." },
        { text: "Target tracking", correct: true, why: "Right. Like a thermostat." }
      ] },
    { q: "Traffic jumps every weekday at 9 AM. Which policy fits best?",
      options: [
        { text: "Scheduled scaling", correct: true, why: "Right. Known traffic at known times." },
        { text: "Target tracking only", correct: false, why: "It holds a metric. A known time points to scheduled." },
        { text: "Simple scaling", correct: false, why: "It reacts to one alarm at a time." }
      ] }
  ]
});
})();
