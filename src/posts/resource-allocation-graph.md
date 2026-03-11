---
title: "Resource Allocation Graph"
slug: "resource-allocation-graph"
date: "2024-03-09T04:04:01.267Z"
brief: "In computer science, a system's potential for deadlocks can be intricively analyzed using a directed graph known as a system resource-allocation graph. This graph is made up of vertices V and edges E. Vertices are split into two categories: P = {P1, ..."
readTime: 3
tags:
tagSlugs:
seoTitle: "Resource Allocation Graph"
seoDescription: "In computer science, a system's potential for deadlocks can be intricively analyzed using a directed graph known as a system resource-allocation graph. This graph is made up of vertices V and edges E. Vertices are split into two categories: P = {P1, ..."
originalUrl: "https://blog.jyotiprakash.org/resource-allocation-graph"
---

In computer science, a system's potential for deadlocks can be intricively analyzed using a directed graph known as a system resource-allocation graph. This graph is made up of vertices V and edges E. Vertices are split into two categories: P = {P1, P2, ..., Pn}, representing all active processes in the system, and R = {R1, R2, ..., Rm}, representing all types of resources available in the system.

Edges in this graph are directed and signify two types of relationships: a request (Pi → Rj) and an assignment (Rj → Pi). A request edge from a process Pi to a resource Rj indicates that Pi is waiting for an instance of Rj. Conversely, an assignment edge from a resource Rj to a process Pi indicates that Pi has been allocated an instance of Rj. Visually, processes are depicted as circles and resource types as rectangles, with instances of resources shown as dots inside these rectangles. A request edge points towards the rectangle (resource type), while an assignment edge specifically points to a dot within that rectangle (resource instance).

Edges are dynamically added or removed based on process requests and the release of resources. When a process requests a resource, a request edge is created. This edge converts into an assignment edge once the request is fulfilled, and is removed when the resource is released by the process.

The example graph provided illustrates a scenario with three processes (P = {P1, P2, P3}), four resource types (R = {R1, R2, R3, R4}), and various relationships between them through request and assignment edges (E = {P1 → R1, P2 → R3, R1 → P2, R2 → P2, R2 → P1, R3 → P3}). It shows the allocation and request of resources such as:

* One instance each of resource types R1 and R3,
    
* Two instances of R2,
    
* Three instances of R4, and describes the state of each process in terms of the resources they are holding and waiting for. For instance, P1 is waiting for R1 while holding R2, P2 is waiting for R3 while holding R1 and R2, and P3 is holding R3.
    

![](/assets/images/resource-allocation-graph/img-0.png)

The presence or absence of cycles within this graph can indicate the potential for deadlock. Specifically, if the graph is free of cycles, it guarantees that the system is not experiencing a deadlock. However, if a cycle is present, the situation becomes more nuanced depending on the nature of the resources involved.

For resource types where only one instance exists, any cycle in the graph is a clear indicator of a deadlock. This means each process in the cycle is waiting on a resource held by another process in the same cycle, creating a deadlock condition where none of the processes can proceed.

When resources have multiple instances, the presence of a cycle doesn't necessarily mean there's a deadlock. In such cases, a cycle suggests the possibility of a deadlock but isn't conclusive evidence of one. The system might still avoid deadlock if resources become available in a way that breaks the cycle.

To illustrate, consider a scenario where adding a request from a process P3 for a resource R2 creates cycles in the graph. If all resources involved have only one instance, this formation confirms a deadlock among the processes in the cycle, as they are all waiting on each other in a closed loop. Conversely, if some resources have multiple instances, a cycle's presence alone doesn't confirm a deadlock; additional factors, like the potential release of a needed resource by another process not in the cycle, could break the deadlock potential.

Thus, whether a cycle in a resource-allocation graph indicates a deadlock depends on the specific configuration of resources (single vs. multiple instances) and the dynamic state of resource allocation and release within the system. In summary, while a cycle-free graph guarantees no deadlock, a graph with a cycle requires further analysis to determine if a deadlock truly exists.

![](/assets/images/resource-allocation-graph/img-1.png)

![](/assets/images/resource-allocation-graph/img-2.png)