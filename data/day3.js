// Day 3 course data: EC2, EBS, EFS, ELB, Auto Scaling. Loaded before the main script.
// Same shape as data/day1.js. Every AWS claim was checked against the pages listed
// above each lesson. Anything those pages did not confirm was left out.
window.DAYS = window.DAYS || {};
window.DAYS[3] = {
      day: 3,
      lessons: [
        // Sources, lesson 1:
        // ec2-1: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AMIs.html
        // ec2-2: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html
        //        https://docs.aws.amazon.com/ec2/latest/instancetypes/instance-type-names.html
        // ec2-3, ec2-5: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-purchasing-options.html
        // ec2-4: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html
        // ec2-6: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-strategies.html
        {
          id: "d3-l1",
          title: "EC2: renting a server",
          story: "EC2 gives you virtual servers called instances. An AMI says what software the server boots with, the instance type says how big it is, and the purchasing option says how you pay. Placement groups decide how close together the servers sit.",
          analogy: "Think of a machine shop: a blueprint for each machine (AMI), machine sizes from bench drill to CNC mill (instance types), and ways to get them: rent by the hour, sign a long lease, or grab idle machines cheap when nobody needs them (Spot).",
          type: "linear",
          nodes: [
            {
              id: "ec2-1",
              step: 1,
              title: "Instance and AMI",
              plainAction: "Launch a server from an AMI, the image that holds its operating system and software.",
              connectorLabel: "Next: pick a size",
              connectorType: "neutral",
              simple: "An EC2 instance is a virtual server. An AMI (Amazon Machine Image) provides the software needed to boot it, plus a list of the disks to attach. One AMI can launch many identical instances.",
              analogy: "A machine blueprint. Every machine built from it comes out the same.",
              example: "The team bakes AMI ami-0abc1234 with their web app installed, then launches 4 identical web servers from it in ap-southeast-1.",
              examTip: "Need many servers with the same setup, fast: build a custom AMI and launch from it.",
              trap: "An AMI belongs to one Region. To launch it in another Region, copy the AMI there first.",
              deeper: "An AMI is specific to a Region, operating system, processor architecture, root volume type and virtualization type. Each AMI contains a block device mapping that lists the volumes to attach at launch."
            },
            {
              id: "ec2-2",
              step: 2,
              title: "Instance types",
              plainAction: "Pick an instance type to set the CPU, memory, storage and network the server gets.",
              connectorLabel: "Next: how you pay",
              connectorType: "neutral",
              simple: "The instance type decides the hardware: CPU, memory, storage and networking. Types are grouped into families such as general purpose, compute optimized, memory optimized, storage optimized and accelerated computing.",
              analogy: "Choosing between a bench drill, a lathe and a heavy CNC mill. Each is built for a different kind of job.",
              example: "m7g.xlarge: m = general purpose series, 7 = generation, g = AWS Graviton processor, xlarge = size.",
              examTip: "Read the first letter: c = compute optimized, m = general purpose, r = memory optimized, i = storage optimized, t = burstable.",
              trap: "Don't pick by size alone. A memory-hungry database fits a memory optimized (r) type better than a bigger general purpose one.",
              deeper: "Instance names follow series, generation, options, then size after the dot. Option letters include a (AMD), g (Graviton), i (Intel), d (instance store volumes) and n (network and EBS optimized). Accelerated computing types use hardware like GPUs."
            },
            {
              id: "ec2-3",
              step: 3,
              title: "On-Demand, Savings Plans, Reserved",
              plainAction: "Pay per second with no commitment, or commit for 1 or 3 years to pay less.",
              connectorLabel: "Next: spare capacity, cheap",
              connectorType: "ok",
              simple: "On-Demand bills by the second with no commitment. Savings Plans cut cost when you commit to a set amount of usage in USD per hour for 1 or 3 years. Reserved Instances cut cost when you commit to an instance configuration, such as type and Region, for 1 or 3 years.",
              analogy: "Renting a machine by the hour, versus signing a 1 or 3 year lease for a lower rate.",
              example: "A web app runs 24/7 at a steady size: the team buys a 3-year Savings Plan for that baseline and uses On-Demand for extra peaks.",
              examTip: "Steady, always-on workload for 1 to 3 years: Savings Plans or Reserved Instances. Short or unpredictable: On-Demand.",
              trap: "Savings Plans commit to spend in USD per hour. Reserved Instances commit to a configuration, such as instance type and Region. Read which one the question describes.",
              deeper: "Capacity Reservations reserve capacity for your instances in a specific Availability Zone. Savings Plans commit to spend per hour; Reserved Instances commit to a specific instance configuration."
            },
            {
              id: "ec2-4",
              step: 4,
              title: "Spot Instances",
              plainAction: "Use spare EC2 capacity at a steep discount for work that can be interrupted.",
              connectorLabel: "Next: your own hardware",
              connectorType: "risk",
              simple: "A Spot Instance uses spare EC2 capacity for less than the On-Demand price. When EC2 needs the capacity back, it stops, hibernates or terminates the instance after a two-minute warning.",
              analogy: "Using the shop's idle machines at night for a fraction of the price, knowing the owner can take one back with two minutes' notice.",
              example: "A nightly batch job splits 10,000 images across 50 Spot Instances. If a few are interrupted, those images are simply processed again.",
              examTip: "Flexible timing and can be interrupted (batch jobs, data analysis, background processing): pick Spot for the lowest cost.",
              trap: "Never pick Spot for a workload that must not be interrupted, like a production database.",
              deeper: "EC2 gives a Spot Instance interruption notice two minutes before interruption. It can also send an earlier rebalance recommendation when a Spot Instance is at higher risk of interruption."
            },
            {
              id: "ec2-5",
              step: 5,
              title: "Dedicated Hosts and Dedicated Instances",
              plainAction: "Run on hardware that no other customer shares, for licensing or compliance.",
              connectorLabel: "Next: where servers sit",
              connectorType: "neutral",
              simple: "A Dedicated Host is a whole physical server for you, so you can bring licenses priced per socket, per core or per VM. Dedicated Instances run on single-tenant hardware, billed by the hour.",
              analogy: "Leasing a whole machine with your own nameplate on it, instead of sharing time on the shop's machines.",
              example: "A company with per-core Windows Server licenses runs its instances on a Dedicated Host to reuse those licenses.",
              examTip: "Bring your own per-socket or per-core software licenses: Dedicated Host.",
              trap: "Dedicated Instances also avoid sharing hardware, but the license clue (per socket, per core) points to Dedicated Hosts.",
              deeper: "Both options keep your instances on hardware dedicated to you. Dedicated Hosts give you a physical host you can use for existing server-bound licenses."
            },
            {
              id: "ec2-6",
              step: 6,
              title: "Placement groups",
              plainAction: "Choose whether instances sit close together, on separate racks, or on separate hardware.",
              connectorLabel: "End of lesson",
              connectorType: "warn",
              simple: "Cluster packs instances close together in one AZ for low latency and high throughput. Partition puts groups of instances on separate racks. Spread puts each instance on distinct hardware.",
              analogy: "Cluster: machines side by side on one bench. Partition: each team on its own power circuit. Spread: every critical machine in a different room.",
              example: "A weather simulation uses a cluster placement group. A Cassandra cluster uses partitions. Three critical license servers use a spread group.",
              examTip: "HPC or tight node-to-node traffic: cluster. HDFS, HBase, Cassandra: partition. A few critical instances kept apart: spread.",
              trap: "A cluster placement group cannot span AZs, so it trades availability for speed.",
              deeper: "Each partition has its own racks, each with its own network and power, and partitions can be in several AZs, up to seven partitions per AZ. A rack-level spread group allows at most seven running instances per AZ."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "A 2-hour nightly batch job that can restart if interrupted, at the lowest cost",
              pick: "Spot Instances",
              why: "Spot is the cheapest option for flexible, interruptible work."
            },
            {
              need: "A steady 24/7 workload for the next 3 years",
              pick: "Savings Plans or Reserved Instances",
              why: "A 1 or 3 year commitment lowers the price of steady usage."
            },
            {
              need: "Lowest latency between instances for a tightly coupled HPC job",
              pick: "Cluster placement group",
              why: "It packs instances close together in one AZ."
            }
          ],
          glossary: [
            { term: "instance", plain: "A virtual server in Amazon EC2." },
            { term: "AMI", plain: "Amazon Machine Image. The software image an instance boots from." },
            { term: "instance type", plain: "The size and kind of hardware an instance gets: CPU, memory, storage, network." },
            { term: "On-Demand", plain: "Pay by the second with no commitment." },
            { term: "Savings Plans", plain: "Commit to an amount of usage per hour for 1 or 3 years to pay less." },
            { term: "Reserved Instances", plain: "Commit to an instance configuration for 1 or 3 years to pay less." },
            { term: "Spot", plain: "Spare EC2 capacity at a discount that can be taken back with a two-minute warning." },
            { term: "Dedicated Host", plain: "A whole physical server for you, useful for bringing your own licenses." },
            { term: "placement group", plain: "A rule for how close together, or how far apart, EC2 places your instances." }
          ]
        },
        // Sources, lesson 2:
        // stor-1: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html
        //         https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes-multi.html
        // stor-2: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html
        // stor-3: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-snapshots.html
        //         https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html
        // stor-4: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/InstanceStorage.html
        //         https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html
        // stor-5: https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html
        //         https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html
        {
          id: "d3-l2",
          title: "Storage for servers: EBS, instance store, EFS",
          story: "A server needs somewhere to keep data. EBS volumes are network disks that outlive the server. Instance store is fast scratch space that disappears when the server stops. EFS is a shared file system many servers can use at once.",
          analogy: "EBS is a toolbox you bolt to one machine and can move later. Instance store is the machine's own tray, emptied whenever it powers down. EFS is the shared stores room every machine in the shop can draw from.",
          type: "linear",
          nodes: [
            {
              id: "stor-1",
              step: 1,
              title: "EBS volume",
              plainAction: "Attach an EBS volume as a disk that keeps its data when the instance stops.",
              connectorLabel: "Next: which kind of disk",
              connectorType: "warn",
              simple: "An Amazon EBS volume is block storage you attach to an EC2 instance, like a hard drive. It persists independently of the instance. The volume and the instance must be in the same Availability Zone.",
              analogy: "A toolbox bolted to one machine. Unbolt it and it keeps its tools, but it only fits machines in the same building.",
              example: "Volume vol-0aa11 (100 GiB gp3) in ap-southeast-1a attaches to instance i-0bb22, also in ap-southeast-1a, as its data disk.",
              examTip: "EBS is tied to one AZ. To move data to another AZ, take a snapshot and create a new volume from it there.",
              trap: "You cannot attach a volume in ap-southeast-1a to an instance in ap-southeast-1b.",
              deeper: "By default a volume stores its data in a single AZ. You can attach several volumes to one instance. Multi-Attach lets one io2 or io1 volume attach to up to 16 Nitro-based instances in the same AZ, but needs a cluster-aware file system. AWS docs also describe newer multi-AZ volumes that replicate across two AZs."
            },
            {
              id: "stor-2",
              step: 2,
              title: "EBS volume types",
              plainAction: "Match the volume type to the job: everyday SSD, high-IOPS SSD, or cheap throughput HDD.",
              connectorLabel: "Next: backups",
              connectorType: "neutral",
              simple: "General Purpose SSD (gp3, gp2) suits boot volumes and everyday work. Provisioned IOPS SSD (io2, io1) suits I/O-heavy databases that need steady, high IOPS. HDD types are for large streaming data: st1 for throughput, sc1 for cold, rarely used data.",
              analogy: "A standard toolbox, a precision tool cabinet for heavy daily use, a long bulk rack for big parts, and a basement shelf for things you rarely need.",
              example: "Boot disk: gp3. Busy order database needing sustained IOPS: io2. Log processing: st1. Old archives read once a quarter: sc1.",
              examTip: "Sustained high IOPS for a database: Provisioned IOPS SSD (io2/io1). Lowest cost for infrequent data: sc1.",
              trap: "st1 and sc1 cannot be boot volumes. A boot volume must be SSD.",
              deeper: "AWS lists io2 for sub-millisecond latency and more than 80,000 IOPS, and io1 for sustained IOPS or more than 16,000 IOPS. st1 targets big data, data warehouses and log processing. sc1 targets infrequently accessed data where the lowest storage cost matters."
            },
            {
              id: "stor-3",
              step: 3,
              title: "EBS snapshots",
              plainAction: "Back up a volume with a point-in-time snapshot and restore it in any AZ or Region.",
              connectorLabel: "Next: fast temporary disks",
              connectorType: "ok",
              simple: "An EBS snapshot is a point-in-time backup of a volume. Snapshots are incremental: only changed blocks are saved. They are stored in Amazon S3 and can restore volumes in any AZ of the Region.",
              analogy: "A photo of the toolbox contents. Each new photo only records what changed, and you can rebuild the toolbox in any building.",
              example: "Snapshot snap-0cc33 of a volume in ap-southeast-1a restores as a new volume in ap-southeast-1b, and a copy goes to ap-northeast-1 for disaster recovery.",
              examTip: "Disaster recovery to another Region: copy EBS snapshots to that Region.",
              trap: "You cannot browse snapshots in the S3 console. They live in S3 buckets that you can't access directly.",
              deeper: "Snapshot data is replicated across all AZs in the Region. You can copy snapshots within a Region, to another Region, and copy snapshots shared with you from another account."
            },
            {
              id: "stor-4",
              step: 4,
              title: "Instance store",
              plainAction: "Use the host's own disks for fast, temporary data you can afford to lose.",
              connectorLabel: "Next: shared files",
              connectorType: "risk",
              simple: "Instance store is temporary block storage on disks physically attached to the host. Data survives a reboot, but is lost when the instance is stopped, hibernated or terminated, or if the disk fails.",
              analogy: "The tray built into the machine. Handy while you work, emptied every time the machine is switched off.",
              example: "A web cache keeps hot files on instance store. If the instance stops, the cache simply refills from the origin.",
              examTip: "Buffers, caches, scratch data, or data copied across a fleet: instance store.",
              trap: "Never keep data you need to keep on instance store. Stopping the instance erases it.",
              deeper: "When the instance stops, hibernates or terminates, every block of the instance store volume is cryptographically erased."
            },
            {
              id: "stor-5",
              step: 5,
              title: "Amazon EFS",
              plainAction: "Share one file system between many Linux servers across AZs.",
              connectorLabel: "End of lesson",
              connectorType: "ok",
              simple: "Amazon EFS is serverless, elastic file storage using NFS. Many instances in several AZs can use the same file system at once, and it grows and shrinks automatically as you add and remove files.",
              analogy: "The shared stores room. Every machine in every building draws from the same shelves, and the room grows with your stock.",
              example: "Six web servers across ap-southeast-1a and 1b mount one EFS file system so uploaded images appear on all of them.",
              examTip: "Shared file storage for many Linux instances across AZs: EFS.",
              trap: "EFS is not supported on Windows-based EC2 instances. Don't pick it for a Windows file share.",
              deeper: "EFS supports NFSv4.0 and NFSv4.1. You create one mount target per AZ. Regional file systems store data across multiple AZs; One Zone file systems keep it in one AZ. On-premises servers can mount EFS over Direct Connect or Site-to-Site VPN."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Many Linux web servers across AZs need the same files",
              pick: "Amazon EFS",
              why: "EFS is shared, multi-AZ file storage. An EBS volume lives in one AZ."
            },
            {
              need: "Fast scratch space for temporary data",
              pick: "Instance store",
              why: "It is on the host's own disks and is fine to lose."
            },
            {
              need: "Database needing sustained high IOPS",
              pick: "Provisioned IOPS SSD (io2)",
              why: "Built for sustained IOPS and low latency."
            }
          ],
          glossary: [
            { term: "EBS", plain: "Amazon Elastic Block Store. Network disks for EC2 that keep data when an instance stops." },
            { term: "IOPS", plain: "Input/output operations per second. How many reads and writes a disk can do." },
            { term: "snapshot", plain: "A point-in-time, incremental backup of an EBS volume, stored in S3." },
            { term: "instance store", plain: "Temporary disks on the host. Data is lost when the instance stops." },
            { term: "EFS", plain: "Amazon Elastic File System. A shared NFS file system for many instances." },
            { term: "NFS", plain: "Network File System. A standard way for servers to share files over a network." },
            { term: "mount target", plain: "The network point in an AZ that instances use to reach an EFS file system." }
          ]
        },
        // Sources, lesson 3:
        // scale-1: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html
        // scale-2: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html
        // scale-3: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html
        // scale-4: https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html
        // scale-5: https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html
        // scale-6: https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html
        //          https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
        {
          id: "d3-l3",
          title: "Spread the load and scale",
          story: "One server is a single point of failure. A load balancer spreads requests across healthy servers in several AZs. An Auto Scaling group keeps the right number of servers running, adding them when busy and replacing broken ones.",
          analogy: "A dispatcher hands each job to a free, working machine (load balancer), and a shift manager calls in more operators when orders pile up and sends them home when it's quiet (Auto Scaling).",
          type: "linear",
          nodes: [
            {
              id: "scale-1",
              step: 1,
              title: "Elastic Load Balancing",
              plainAction: "Put a load balancer in front of servers so traffic only goes to healthy ones.",
              connectorLabel: "Next: routing web requests",
              connectorType: "ok",
              simple: "A load balancer accepts traffic from clients and routes it to registered targets, such as EC2 instances, in one or more AZs. It checks their health and only sends traffic to healthy targets.",
              analogy: "A dispatcher who hands each job to a working machine and skips any machine that's broken down.",
              example: "Load balancer web-lb has targets in ap-southeast-1a and 1b. When one instance fails its health check, traffic goes only to the others.",
              examTip: "High availability for a web tier: a load balancer across at least two AZs with health checks.",
              trap: "Registering targets in an AZ is not enough. The AZ must also be enabled on the load balancer, or those targets get no traffic.",
              deeper: "A listener checks for connection requests on a protocol and port. With cross-zone load balancing, each load balancer node spreads traffic across targets in all enabled AZs. It is always on for Application Load Balancers at the load balancer level, and off by default for Network and Gateway Load Balancers."
            },
            {
              id: "scale-2",
              step: 2,
              title: "Application Load Balancer",
              plainAction: "Route HTTP and HTTPS requests by host, path or headers to different target groups.",
              connectorLabel: "Next: raw speed and fixed IPs",
              connectorType: "ok",
              simple: "An Application Load Balancer (ALB) works at layer 7, the application layer. Listener rules send requests to different target groups based on the host, the URL path, headers, methods, query parameters or source IP.",
              analogy: "A dispatcher who reads the work order: welding jobs go to the welding bay, painting jobs to the paint shop.",
              example: "shop.example.com/api/* goes to target group api-tg; shop.example.com/images/* goes to target group img-tg.",
              examTip: "Path-based or host-based routing for web apps or microservices: ALB.",
              trap: "Need a static IP address or non-HTTP protocols like UDP? That points to a Network Load Balancer, not ALB.",
              deeper: "Targets can be EC2 instances, containers, IP addresses (including outside the VPC) and Lambda functions. Health checks are set per target group, and one target can be in several target groups."
            },
            {
              id: "scale-3",
              step: 3,
              title: "Network Load Balancer",
              plainAction: "Balance TCP, UDP and TLS traffic at very high volume with a static IP per AZ.",
              connectorLabel: "Next: firewalls in the path",
              connectorType: "ok",
              simple: "A Network Load Balancer (NLB) works at layer 4 and can handle millions of requests per second. Each load balancer node gets a static IP address in its AZ, and you can attach one Elastic IP per subnet.",
              analogy: "A conveyor belt sorter. It doesn't read the work order, it just moves huge volumes very fast to the right line.",
              example: "A multiplayer game server uses UDP. Players connect to the NLB's Elastic IP 203.0.113.30, which a partner can allow-list in their firewall.",
              examTip: "Static or Elastic IP, extreme volume, TCP or UDP: NLB.",
              trap: "Don't pick ALB when the question needs UDP or a fixed IP that partners allow-list.",
              deeper: "NLB target groups support TCP, UDP, TCP_UDP, TLS, QUIC and TCP_QUIC. Cross-zone load balancing is off by default for NLB."
            },
            {
              id: "scale-4",
              step: 4,
              title: "Gateway Load Balancer",
              plainAction: "Send traffic through a fleet of third-party firewall or inspection appliances.",
              connectorLabel: "Next: keep the right number of servers",
              connectorType: "neutral",
              simple: "A Gateway Load Balancer (GWLB) lets you deploy, scale and manage virtual appliances such as firewalls, intrusion detection and prevention systems, and deep packet inspection. It works at layer 3, the network layer.",
              analogy: "A quality inspection station every part passes through before it reaches the floor, with more inspectors added as volume grows.",
              example: "All traffic into the VPC passes a GWLB endpoint, then a fleet of third-party firewall appliances, before reaching the app.",
              examTip: "Third-party virtual appliances (firewalls, IDS/IPS) inline: Gateway Load Balancer.",
              trap: "GWLB is not for spreading web requests across app servers. Use ALB or NLB for that.",
              deeper: "GWLB and its appliances exchange traffic using the GENEVE protocol on port 6081. Gateway Load Balancer endpoints carry traffic across VPC boundaries."
            },
            {
              id: "scale-5",
              step: 5,
              title: "Auto Scaling group",
              plainAction: "Keep between a minimum and maximum number of instances, and replace unhealthy ones.",
              connectorLabel: "Next: when to scale",
              connectorType: "ok",
              simple: "An Auto Scaling group is a collection of EC2 instances. It never goes below the minimum or above the maximum, keeps the desired number running, and replaces impaired instances. It launches instances from a launch template.",
              analogy: "A shift manager with a rule: never fewer than 2 operators, never more than 10, and if one goes home sick, call in a replacement.",
              example: "ASG web-asg: min 2, desired 4, max 10, across ap-southeast-1a and 1b, using launch template web-lt.",
              examTip: "Self-healing fleet that keeps a set number of servers: Auto Scaling group with health checks.",
              trap: "Don't confuse desired with maximum. Desired is how many run now; maximum is the ceiling.",
              deeper: "You can give a group several AZs, and Amazon EC2 Auto Scaling balances instances evenly across them as it scales. It replaces terminated or impaired instances to keep the desired capacity."
            },
            {
              id: "scale-6",
              step: 6,
              title: "Scaling policies",
              plainAction: "Tell the group when to add or remove instances: by a target, by schedule, or by forecast.",
              connectorLabel: "End of lesson",
              connectorType: "neutral",
              simple: "Target tracking keeps a metric, like average CPU, near a target value, the way a thermostat holds a temperature. Step and simple scaling react to alarms. Scheduled scaling acts at set times, and predictive scaling adds capacity ahead of daily and weekly patterns.",
              analogy: "A thermostat for staff: set the target workload, and operators are added or sent home to hold it.",
              example: "Target tracking keeps average CPU of web-asg near 50%. A scheduled action raises the minimum to 8 every weekday at 8:45 AM before the morning rush.",
              examTip: "Simplest way to hold a metric steady: target tracking. Known traffic at known times: scheduled. Repeating daily or weekly pattern: predictive.",
              trap: "Simple scaling makes one adjustment per alarm, then waits for a cooldown before it can act again.",
              deeper: "AWS strongly recommends target tracking with a metric that falls as capacity grows, such as average CPU utilization or average request count per target. Step scaling changes capacity by different amounts depending on how big the alarm breach is."
            }
          ],
          presets: [],
          pickXoverY: [
            {
              need: "Route /api to one service and /images to another",
              pick: "Application Load Balancer",
              why: "ALB listener rules route on path and host."
            },
            {
              need: "UDP traffic and a fixed IP partners can allow-list",
              pick: "Network Load Balancer",
              why: "NLB works at layer 4 and gives a static IP per AZ."
            },
            {
              need: "Traffic jumps every weekday at 9 AM",
              pick: "Scheduled or predictive scaling",
              why: "Both add capacity before the known rush instead of after it."
            }
          ],
          glossary: [
            { term: "load balancer", plain: "Spreads incoming traffic across several healthy targets." },
            { term: "target group", plain: "A set of targets, like EC2 instances, that a load balancer sends traffic to." },
            { term: "health check", plain: "A regular test that marks a target healthy or unhealthy." },
            { term: "ALB", plain: "Application Load Balancer. Layer 7, routes HTTP/HTTPS by host, path and headers." },
            { term: "NLB", plain: "Network Load Balancer. Layer 4, very high volume, static IP per AZ." },
            { term: "Auto Scaling group", plain: "A group of EC2 instances kept between a minimum and maximum size." },
            { term: "launch template", plain: "The saved settings an Auto Scaling group uses to launch instances." },
            { term: "target tracking", plain: "A scaling policy that holds a metric near a target value, like a thermostat." }
          ]
        }
      ],
      compare: [
        {
          need: "Cheapest compute for a batch job that can be interrupted",
          pick: "Spot Instances",
          why: "Spare capacity at a steep discount, with a two-minute interruption warning.",
          wrongOptions: [
            { name: "Reserved Instances", whyWrong: "A 1 or 3 year commitment does not fit a short, flexible job." },
            { name: "Dedicated Hosts", whyWrong: "For licensing and isolation, not lowest cost." }
          ]
        },
        {
          need: "Storage shared by many Linux instances in several AZs",
          pick: "Amazon EFS",
          why: "A shared NFS file system that many instances across AZs can use at once.",
          wrongOptions: [
            { name: "EBS volume", whyWrong: "Lives in one AZ and normally attaches to one instance." },
            { name: "Instance store", whyWrong: "Temporary and tied to one host." }
          ]
        },
        {
          need: "Fast temporary cache that is fine to lose",
          pick: "Instance store",
          why: "Disks on the host, ideal for buffers, caches and scratch data.",
          wrongOptions: [
            { name: "EBS io2", whyWrong: "Built for sustained IOPS on data you keep, more than a throwaway cache needs." },
            { name: "Amazon EFS", whyWrong: "Shared and durable, more than a cache needs." }
          ]
        },
        {
          need: "Route web requests by URL path to different services",
          pick: "Application Load Balancer",
          why: "Layer 7 listener rules route on path, host and headers.",
          wrongOptions: [
            { name: "Network Load Balancer", whyWrong: "Layer 4, it does not read URL paths." },
            { name: "Gateway Load Balancer", whyWrong: "For inline appliances like firewalls, not web routing." }
          ]
        },
        {
          need: "Keep average CPU of a fleet near 60% with the least setup",
          pick: "Target tracking scaling policy",
          why: "Works like a thermostat: set the target and it adjusts capacity.",
          wrongOptions: [
            { name: "Simple scaling", whyWrong: "One adjustment per alarm, then a cooldown before the next, and you set the alarms yourself." },
            { name: "Scheduled scaling", whyWrong: "Acts at fixed times, not on actual load." }
          ]
        }
      ],
      quiz: [
        {
          id: "q-d3-l1-1",
          lessonId: "d3-l1",
          scenario: "A genomics team runs analysis jobs that take a few hours, can restart from checkpoints, and have no deadline. Which option costs the least?",
          options: [
            { text: "On-Demand Instances", correct: false, why: "Works, but costs more than Spot for interruptible work." },
            { text: "Spot Instances", correct: true, why: "Flexible, interruptible jobs are exactly what Spot is for." },
            { text: "Dedicated Hosts", correct: false, why: "For licensing and isolation, and the most expensive here." },
            { text: "3-year Reserved Instances", correct: false, why: "A long commitment does not fit occasional jobs." }
          ],
          takeaway: "Interruptible, flexible timing: Spot."
        },
        {
          id: "q-d3-l1-2",
          lessonId: "d3-l1",
          scenario: "A company must reuse its existing per-core software licenses on AWS. Which option fits?",
          options: [
            { text: "Spot Instances", correct: false, why: "Spot is about price, not licensing." },
            { text: "Savings Plans", correct: false, why: "A billing commitment does not give you a physical host." },
            { text: "Dedicated Hosts", correct: true, why: "A whole physical host lets you bring per-socket or per-core licenses." },
            { text: "Capacity Reservations", correct: false, why: "Reserves capacity in an AZ but does not help with licenses." }
          ],
          takeaway: "Bring your own per-socket or per-core licenses: Dedicated Hosts."
        },
        {
          id: "q-d3-l1-3",
          lessonId: "d3-l1",
          scenario: "An HPC application needs the lowest possible network latency between its 20 instances. Which placement group should you use?",
          options: [
            { text: "Spread", correct: false, why: "Spread puts instances on distinct hardware, which is the opposite of close together." },
            { text: "Partition", correct: false, why: "Partition isolates racks for big distributed systems like Cassandra." },
            { text: "No placement group, but many AZs", correct: false, why: "Spreading across AZs adds distance, not speed." },
            { text: "Cluster", correct: true, why: "Cluster packs instances close together in one AZ for low latency." }
          ],
          takeaway: "Lowest latency between instances: cluster placement group."
        },
        {
          id: "q-d3-l2-1",
          lessonId: "d3-l2",
          scenario: "An app writes session files to instance store. After the instance is stopped and started for patching, the files are gone. Why?",
          options: [
            { text: "Instance store data does not persist when an instance stops", correct: true, why: "It is erased on stop, hibernate and terminate. Only a reboot keeps it." },
            { text: "The EBS snapshot was not taken", correct: false, why: "Snapshots are for EBS, not instance store." },
            { text: "The instance moved to another Region", correct: false, why: "Stopping and starting does not change the Region." },
            { text: "EFS deleted the files", correct: false, why: "The files were on instance store, not EFS." }
          ],
          takeaway: "Instance store survives reboot only. Keep data you need on EBS or EFS."
        },
        {
          id: "q-d3-l2-2",
          lessonId: "d3-l2",
          scenario: "A team needs to move an EBS volume's data from ap-southeast-1a to an instance in ap-southeast-1b. What should they do?",
          options: [
            { text: "Detach the volume and attach it to the instance in 1b", correct: false, why: "A volume must be in the same AZ as the instance." },
            { text: "Take a snapshot, then create a new volume from it in 1b", correct: true, why: "Snapshots can restore volumes in any AZ of the Region." },
            { text: "Turn on Multi-Attach", correct: false, why: "Multi-Attach only works within one AZ." },
            { text: "Copy the volume with the S3 console", correct: false, why: "Snapshots are not reachable through the S3 console." }
          ],
          takeaway: "Change AZ with EBS: snapshot, then restore in the new AZ."
        },
        {
          id: "q-d3-l2-3",
          lessonId: "d3-l2",
          scenario: "A content site runs 8 Linux web servers across three AZs. Uploaded files must be visible to all servers right away. Which storage fits?",
          options: [
            { text: "One gp3 EBS volume shared by all servers", correct: false, why: "An EBS volume lives in one AZ and gp3 does not support Multi-Attach." },
            { text: "Instance store on each server", correct: false, why: "Each server's instance store is separate and temporary." },
            { text: "Amazon EFS", correct: true, why: "One shared file system that instances in several AZs can use at once." },
            { text: "sc1 volumes", correct: false, why: "Cold HDD is for rarely used data on one instance." }
          ],
          takeaway: "Shared files across many Linux instances and AZs: EFS."
        },
        {
          id: "q-d3-l3-1",
          lessonId: "d3-l3",
          scenario: "A retailer needs /checkout and /catalog sent to different groups of servers. Which load balancer fits?",
          options: [
            { text: "Network Load Balancer", correct: false, why: "NLB works at layer 4 and does not read URL paths." },
            { text: "Application Load Balancer", correct: true, why: "ALB listener rules route on URL path." },
            { text: "Gateway Load Balancer", correct: false, why: "GWLB sends traffic through inspection appliances." },
            { text: "An internet gateway", correct: false, why: "It connects the VPC to the internet but does not balance load." }
          ],
          takeaway: "Path or host routing: ALB."
        },
        {
          id: "q-d3-l3-2",
          lessonId: "d3-l3",
          scenario: "A partner's firewall only allows traffic to fixed IP addresses. Your service uses TCP and must scale to very high volume. Which load balancer?",
          options: [
            { text: "Application Load Balancer", correct: false, why: "ALB is for HTTP/HTTPS routing; the fixed IP clue points elsewhere." },
            { text: "Gateway Load Balancer", correct: false, why: "GWLB is for inline appliances." },
            { text: "A single EC2 instance with an Elastic IP", correct: false, why: "One instance is a single point of failure and does not scale." },
            { text: "Network Load Balancer with Elastic IPs", correct: true, why: "NLB gives a static IP per AZ, takes Elastic IPs, and handles millions of requests per second." }
          ],
          takeaway: "Fixed IPs and very high TCP or UDP volume: NLB."
        },
        {
          id: "q-d3-l3-3",
          lessonId: "d3-l3",
          scenario: "An Auto Scaling group has min 2, desired 3, max 6. One instance fails its health check. What happens?",
          options: [
            { text: "The group drops to 2 instances and stays there", correct: false, why: "The group works to keep the desired capacity, not the minimum." },
            { text: "Auto Scaling replaces it to get back to 3", correct: true, why: "Impaired instances are replaced to keep the desired capacity." },
            { text: "The group scales to 6", correct: false, why: "Max is a ceiling, not a target." },
            { text: "Nothing, until an admin acts", correct: false, why: "Replacing impaired instances is automatic." }
          ],
          takeaway: "Auto Scaling keeps desired capacity and replaces unhealthy instances."
        }
      ]
};
