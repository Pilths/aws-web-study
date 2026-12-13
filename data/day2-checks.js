// Day 2 quick checks: two short questions after each concept, keyed by node id.
// Every answer comes from the docs-checked text of that concept in data/day2.js.
(function () {
window.CHECKS = window.CHECKS || {};
Object.assign(window.CHECKS, {
  "vpc-1": [
    { q: "Which CIDR block can you give a new VPC?",
      options: [
        { text: "10.0.0.0/16", correct: true, why: "Right. VPC blocks run from /16 to /28." },
        { text: "10.0.0.0/8", correct: false, why: "/8 is bigger than the /16 maximum." },
        { text: "10.0.0.0/30", correct: false, why: "/30 is smaller than the /28 minimum." }
      ] },
    { q: "Your VPC is running out of IP addresses. How do you grow it?",
      options: [
        { text: "Resize the existing CIDR block", correct: false, why: "Existing blocks can't be resized." },
        { text: "Add another CIDR block to the VPC", correct: true, why: "Right. You can't resize a block, but you can add one." },
        { text: "Delete the VPC and start again", correct: false, why: "Not needed. Add a block to the same VPC." }
      ] }
  ],
  "vpc-2": [
    { q: "How many usable IP addresses does a /24 subnet give you?",
      options: [
        { text: "256", correct: false, why: "AWS reserves 5 addresses in every subnet." },
        { text: "254", correct: false, why: "AWS keeps 5, not 2." },
        { text: "251", correct: true, why: "Right. AWS keeps 5 of the 256." }
      ] },
    { q: "Can one subnet span two Availability Zones?",
      options: [
        { text: "No, a subnet sits in one AZ", correct: true, why: "Right. Use a subnet in each AZ." },
        { text: "Yes", correct: false, why: "A subnet can't span zones." },
        { text: "Yes, if it's large enough", correct: false, why: "Size doesn't matter. One subnet, one AZ." }
      ] }
  ],
  "vpc-3": [
    { q: "A route table has 0.0.0.0/0 to an internet gateway and 10.2.0.0/16 to a peering connection. Where does traffic to 10.2.5.9 go?",
      options: [
        { text: "The internet gateway", correct: false, why: "0.0.0.0/0 is the least specific match." },
        { text: "The peering connection", correct: true, why: "Right. The most specific match wins." },
        { text: "Whichever route is listed first", correct: false, why: "Order doesn't matter. Longest prefix wins." }
      ] },
    { q: "A subnet has no explicit route table association. Which does it use?",
      options: [
        { text: "None, so it has no routes", correct: false, why: "It falls back to the main route table." },
        { text: "The most recently created one", correct: false, why: "It uses the main route table." },
        { text: "The VPC's main route table", correct: true, why: "Right." }
      ] }
  ],
  "vpc-4": [
    { q: "An instance has a public IP but can't reach the internet. Its route table only has the local route. Fix?",
      options: [
        { text: "Add a route 0.0.0.0/0 to the internet gateway", correct: true, why: "Right. A public IP alone isn't enough." },
        { text: "Give it an Elastic IP as well", correct: false, why: "It still needs the route to the internet gateway." },
        { text: "Restart the instance", correct: false, why: "Restarting doesn't add a route." }
      ] },
    { q: "What makes a subnet public?",
      options: [
        { text: "Its name includes the word public", correct: false, why: "The name does nothing." },
        { text: "Its route table has a route to an internet gateway", correct: true, why: "Right." },
        { text: "It contains a NAT gateway", correct: false, why: "A public subnet is defined by its route to the internet gateway." }
      ] }
  ],
  "vpc-5": [
    { q: "Private instances need to download updates, and nothing outside may start a connection to them. What fits?",
      options: [
        { text: "A route from the private subnet straight to the internet gateway", correct: false, why: "That makes the subnet public." },
        { text: "A NAT gateway in the private subnet", correct: false, why: "A public NAT gateway goes in a public subnet." },
        { text: "A NAT gateway in a public subnet", correct: true, why: "Right. Out only, nothing in." }
      ] },
    { q: "Your app uses two AZs, with one NAT gateway in AZ a. What's the risk?",
      options: [
        { text: "If AZ a fails, AZ b loses outbound internet. Add one NAT gateway per AZ", correct: true, why: "Right. A NAT gateway lives in one AZ." },
        { text: "None, a NAT gateway covers the whole Region", correct: false, why: "A NAT gateway lives in one AZ." },
        { text: "Only extra cost, no availability risk", correct: false, why: "The single AZ is an availability risk." }
      ] }
  ],
  "vpc-6": [
    { q: "An instance in your new custom VPC can't reach the internet, but one in the default VPC could. Why?",
      options: [
        { text: "Custom VPCs can never reach the internet", correct: false, why: "They can, once you add a gateway and routes." },
        { text: "A new VPC has no internet gateway until you add one", correct: true, why: "Right." },
        { text: "Only the default VPC supports public IPs", correct: false, why: "Custom VPCs can use them too." }
      ] },
    { q: "What does the default VPC come with?",
      options: [
        { text: "No subnets at all", correct: false, why: "It has one default subnet per AZ." },
        { text: "A NAT gateway in each AZ", correct: false, why: "It comes with an internet gateway, not NAT gateways." },
        { text: "A default subnet in each AZ and an attached internet gateway", correct: true, why: "Right." }
      ] }
  ],
  "fw-1": [
    { q: "A security group allows inbound TCP 443. Do you need an outbound rule for the replies?",
      options: [
        { text: "No, security groups are stateful", correct: true, why: "Right. Replies to allowed requests go out automatically." },
        { text: "Yes, for every port", correct: false, why: "That's how a NACL behaves, not a security group." },
        { text: "Only for ports above 1024", correct: false, why: "Stateful covers every allowed request, whatever the port." }
      ] },
    { q: "You create a new security group and change nothing. What can get in?",
      options: [
        { text: "Everything", correct: false, why: "It allows all outbound, not inbound." },
        { text: "Nothing", correct: true, why: "Right. A new group has no inbound rules." },
        { text: "Only SSH", correct: false, why: "There are no inbound rules at all." }
      ] }
  ],
  "fw-2": [
    { q: "The database must accept port 3306 only from app servers that Auto Scaling replaces often. Best rule?",
      options: [
        { text: "Source: the current IPs of the app servers", correct: false, why: "Those IPs change when instances are replaced." },
        { text: "Source: 0.0.0.0/0", correct: false, why: "That opens the database to everyone." },
        { text: "Source: the app tier's security group", correct: true, why: "Right. It follows the instances as they come and go." }
      ] },
    { q: "What can a security group rule use as its source?",
      options: [
        { text: "An IP range or a security group ID", correct: true, why: "Right." },
        { text: "Only an IP range", correct: false, why: "It can name a security group too." },
        { text: "An IAM role", correct: false, why: "Security groups don't use IAM roles." }
      ] }
  ],
  "fw-3": [
    { q: "You need to block one IP address, 192.0.2.50, from a subnet. What fits?",
      options: [
        { text: "A security group deny rule", correct: false, why: "Security groups have no deny rules." },
        { text: "A network ACL deny rule", correct: true, why: "Right. NACLs can deny." },
        { text: "A route table entry", correct: false, why: "Routes decide where traffic goes, not what is blocked." }
      ] },
    { q: "NACL rule 100 allows all traffic. Rule 200 denies 192.0.2.50. What happens to traffic from 192.0.2.50?",
      options: [
        { text: "Denied, because deny beats allow", correct: false, why: "That's IAM. NACLs go by rule number." },
        { text: "Denied, because the highest number wins", correct: false, why: "The lowest number is checked first." },
        { text: "Allowed, because rule 100 matches first", correct: true, why: "Right. Checking stops at the first match." }
      ] }
  ],
  "fw-4": [
    { q: "A custom NACL allows inbound 443 but has no outbound rule for the replies. Result?",
      options: [
        { text: "Replies are blocked", correct: true, why: "Right. NACLs are stateless, so replies need their own allow." },
        { text: "It works, because NACLs are stateful", correct: false, why: "NACLs are stateless." },
        { text: "It works, because the security group allows it", correct: false, why: "Both layers must allow. The NACL blocks the reply." }
      ] },
    { q: "Which is instance level, allow only and stateful?",
      options: [
        { text: "Network ACL", correct: false, why: "A NACL is subnet level, allows and denies, and is stateless." },
        { text: "Security group", correct: true, why: "Right." },
        { text: "Route table", correct: false, why: "A route table isn't a firewall." }
      ] }
  ],
  "fw-5": [
    { q: "Which IP addresses tried to reach your database subnet?",
      options: [
        { text: "AWS CloudTrail", correct: false, why: "CloudTrail logs API calls, not IP traffic." },
        { text: "AWS Config", correct: false, why: "Config tracks resource settings." },
        { text: "VPC Flow Logs", correct: true, why: "Right. They capture IP traffic information." }
      ] },
    { q: "Do VPC Flow Logs slow your traffic?",
      options: [
        { text: "No, they're collected outside the traffic path", correct: true, why: "Right." },
        { text: "Yes, slightly", correct: false, why: "They don't affect throughput or latency." },
        { text: "Only when sent to S3", correct: false, why: "The destination doesn't matter." }
      ] }
  ],
  "con-1": [
    { q: "A private subnet needs S3 access with no extra charge. What fits?",
      options: [
        { text: "An interface endpoint", correct: false, why: "It works, but you pay per hour and per GB." },
        { text: "A gateway endpoint", correct: true, why: "Right. No additional charge, and no NAT needed." },
        { text: "A NAT gateway", correct: false, why: "It works, but S3 traffic then goes through NAT instead of a free private route." }
      ] },
    { q: "Can a gateway endpoint reach an S3 bucket in another Region?",
      options: [
        { text: "Yes", correct: false, why: "Gateway endpoints work in the same Region only." },
        { text: "Yes, through VPC peering", correct: false, why: "Peered VPCs can't use your gateway endpoint either." },
        { text: "No, only the same Region", correct: true, why: "Right. Prefix lists are Region-specific." }
      ] }
  ],
  "con-2": [
    { q: "A private subnet needs private access to Secrets Manager. What fits?",
      options: [
        { text: "An interface endpoint", correct: true, why: "Right. Powered by AWS PrivateLink." },
        { text: "A gateway endpoint", correct: false, why: "Gateway endpoints only cover S3 and DynamoDB." },
        { text: "VPC peering", correct: false, why: "Peering connects two VPCs, not a service." }
      ] },
    { q: "How are interface endpoints billed?",
      options: [
        { text: "They're free", correct: false, why: "Gateway endpoints are free. Interface endpoints aren't." },
        { text: "Per hour per AZ, plus per GB processed", correct: true, why: "Right." },
        { text: "Per API request only", correct: false, why: "It's per hour per AZ plus per GB." }
      ] }
  ],
  "con-3": [
    { q: "VPC A peers with B, and A peers with C. Can B reach C?",
      options: [
        { text: "Yes, through A", correct: false, why: "Peering isn't transitive." },
        { text: "Yes, if they are in the same account", correct: false, why: "Same account doesn't make it transitive." },
        { text: "No", correct: true, why: "Right. Peering isn't transitive." }
      ] },
    { q: "Can you peer two VPCs that both use 10.0.0.0/16?",
      options: [
        { text: "No", correct: true, why: "Right. Ranges can't overlap." },
        { text: "Yes", correct: false, why: "Overlapping ranges can't be peered." },
        { text: "Yes, if they're in different Regions", correct: false, why: "Overlap blocks peering in any Region." }
      ] }
  ],
  "con-4": [
    { q: "40 VPCs and an office VPN all need to reach each other. What fits?",
      options: [
        { text: "A full mesh of VPC peering connections", correct: false, why: "It works, but that's hundreds of connections." },
        { text: "AWS Transit Gateway", correct: true, why: "Right. Each attaches once to the hub." },
        { text: "Peer every VPC to one central VPC", correct: false, why: "Peering isn't transitive, so they still can't reach each other." }
      ] },
    { q: "What does a transit gateway use to decide where traffic goes next?",
      options: [
        { text: "Security groups", correct: false, why: "Security groups filter traffic. They don't route it." },
        { text: "Network ACLs", correct: false, why: "NACLs filter traffic at subnets." },
        { text: "Its route tables", correct: true, why: "Right." }
      ] }
  ]
});
})();
