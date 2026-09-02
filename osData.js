const osData = {

"Introduction to Operating Systems": [
{
title: "Introduction to Operating Systems",
youtube: "Gate Smashers Operating System Introduction",
notes: [
"An Operating System (OS) is system software that manages computer hardware and software resources and provides common services for computer programs.",
"Key Goals: Convenience (user-friendly interface), Efficiency (maximum hardware utilization), and Resource Management.",
"Types of OS: Batch OS, Multi-programmed OS, Time-Sharing (Multitasking) OS, Real-Time OS (RTOS - Hard & Soft), Distributed OS.",
"Dual Mode Operation: User Mode (restricted instructions, user processes) and Kernel/Supervisor Mode (privileged instructions, OS core), toggled via Mode Bit.",
"Kernel Types: Monolithic Kernel (all services in kernel space - Linux), Microkernel (minimal services in kernel, servers in user space - QNX/Mach), Hybrid (Windows, macOS)."
],
syntax: `-- Conceptual User to Hardware Hierarchy
[ User Applications ]
         ↓
  [ System Calls API ]
         ↓
  [ Operating System Kernel ]
         ↓
[ Computer Hardware (CPU, RAM, Disks) ]`,
example: `// Example of Dual Mode transition:
// 1. User application calls read() / printf()
// 2. A trap (software interrupt) is generated
// 3. Mode bit changes from 1 (User Mode) to 0 (Kernel Mode)
// 4. Kernel executes system call handler and copies data
// 5. Mode bit flips back to 1 (User Mode) and execution resumes`,
practice: [
"GeeksforGeeks Operating Systems Basics",
"GateOverflow OS Practice",
"Sanfoundry OS MCQs"
],
interview: [
"What is an Operating System and what are its primary functions?",
"What is the difference between User Mode and Kernel Mode? Why is dual-mode execution essential?",
"Explain Monolithic Kernel vs Microkernel with examples.",
"What is a Trap vs an Interrupt?",
"What is a Real-Time Operating System (RTOS)? Distinguish Hard RTOS vs Soft RTOS."
]
}
],

"Processes & Process Management": [
{
title: "Processes and Process Control Block (PCB)",
youtube: "Gate Smashers Process State Diagram",
notes: [
"Process: A program in execution. Contains program code (Text Section), Program Counter, Stack (local variables, return addresses), Data (global/static variables), and Heap (dynamic memory).",
"Process States: New -> Ready -> Running -> Waiting/Blocked -> Terminated (plus Suspended Ready and Suspended Blocked in virtual memory).",
"Process Control Block (PCB): Data structure maintained by the OS for every process containing: Process ID (PID), State, Program Counter, CPU Registers, Memory Limits, Open Files list, and Scheduling Info.",
"Context Switching: Mechanism of saving the state of the currently running process (in its PCB) and loading the saved state of the next scheduled process. It represents pure CPU overhead."
],
syntax: `-- Process Memory Layout (Bottom to Top)
+-----------------------+ High Memory (0xFFFFFFFF)
|        Stack          | ↓ (grows downwards)
|                       |
|        Heap           | ↑ (grows upwards: malloc/new)
|   BSS (Uninit Data)   |
|   Data (Init Globals) |
|   Text (Code Binary)  | Low Memory (0x00000000)
+-----------------------+`,
example: `// Process Creation in C/Linux using fork()
#include <stdio.h>
#include <unistd.h>

int main() {
    pid_t pid = fork();
    if (pid == 0) {
        printf("Child Process: PID = %d, Parent PID = %d\\n", getpid(), getppid());
    } else if (pid > 0) {
        printf("Parent Process: Child PID = %d\\n", pid);
    } else {
        printf("Fork failed!\\n");
    }
    return 0;
}`,
practice: [
"Linux fork() questions on GeeksforGeeks",
"LeetCode Concurrency"
],
interview: [
"What is the difference between a Program and a Process?",
"Explain the Process State Transition Diagram.",
"What is Context Switching and why does it represent OS overhead?",
"What is PCB (Process Control Block) and what does it contain?",
"What happens during fork() and exec() system calls in Unix/Linux?"
]
}
],

"Threads & Multithreading": [
{
title: "Threads & Multithreading Models",
youtube: "Gate Smashers Process vs Thread",
notes: [
"Thread: A lightweight process (LWP) and the basic unit of CPU utilization. Shares Code, Data, and OS Resources (files, sockets) with peer threads in the same process.",
"Private to each Thread: Thread ID, Program Counter (PC), Register Set, and private Call Stack.",
"Advantages of Threads: Responsiveness, Resource Sharing, Economy (faster creation and context switching than processes), Scalability across multi-core systems.",
"User-Level Threads (ULT) vs Kernel-Level Threads (KLT): ULT is managed by user-space thread library without kernel awareness; KLT is managed directly by the OS scheduler.",
"Multithreading Models: Many-to-One, One-to-One (Linux/Windows standard), Many-to-Many."
],
syntax: `-- Memory Comparison
Single Process with 3 Threads:
[ Shared Code | Shared Data | Shared Open Files ]
------------------------------------------------
Thread 1: [ Registers | PC | Stack ]
Thread 2: [ Registers | PC | Stack ]
Thread 3: [ Registers | PC | Stack ]`,
example: `// Java Multithreading Example
class Worker extends Thread {
    public void run() {
        System.out.println("Thread running: " + Thread.currentThread().getId());
    }
}
public class Main {
    public static void main(String[] args) {
        Worker t1 = new Worker();
        t1.start(); // Spawns new OS thread
    }
}`,
practice: [
"HackerRank Multithreading Java",
"LeetCode Print in Order"
],
interview: [
"What is the key difference between a Process and a Thread?",
"What is shared between threads of the same process and what is private?",
"Explain User Level Threads vs Kernel Level Threads.",
"What is a Zombie Process vs an Orphan Process?",
"What is thread safety and how do you achieve it?"
]
}
],

"CPU Scheduling Algorithms": [
{
title: "CPU Scheduling Algorithms",
youtube: "Gate Smashers CPU Scheduling Algorithms",
notes: [
"CPU Scheduling: The process of selecting which ready process to assign to the CPU core.",
"Criteria: CPU Utilization, Throughput (processes completed per unit time), Turnaround Time (Completion Time - Arrival Time), Waiting Time (Turnaround Time - Burst Time), Response Time.",
"Preemptive vs Non-Preemptive: Preemptive allows interrupting a running process (Round Robin, SRTF); Non-preemptive runs a process until it yields or terminates (FCFS, SJF).",
"FCFS (First-Come, First-Served): Simple, non-preemptive. Suffers from Convoy Effect (short processes wait behind long ones).",
"SJF / SRTF (Shortest Job First / Shortest Remaining Time First): Provably optimal minimum average waiting time. Difficult to know burst time in advance; risk of Starvation.",
"Round Robin (RR): Preemptive, designed for time-sharing. Uses fixed Time Quantum (q). If q too large -> degrades to FCFS; if q too small -> excessive context switch overhead.",
"Priority Scheduling: CPU allocated to highest priority. Suffers from Starvation (solved via Aging)."
],
syntax: `-- Key Scheduling Formulas:
1. Turnaround Time (TAT) = Completion Time (CT) - Arrival Time (AT)
2. Waiting Time (WT)      = Turnaround Time (TAT) - Burst Time (BT)
3. Response Time (RT)    = First CPU Allocation Time - Arrival Time`,
example: `/* Scheduling Summary Table:
Process | AT | BT | Priority |
P1      | 0  | 5  | 2        |
P2      | 1  | 3  | 1 (High) |
P3      | 2  | 8  | 3        |

SRTF Execution Order: P1 (0-1), P2 (1-4), P1 (4-8), P3 (8-16) */`,
practice: [
"GeeksforGeeks CPU Scheduling Practice",
"GateOverflow Previous Year Scheduling Questions"
],
interview: [
"Explain FCFS, SJF, Round Robin, and Priority Scheduling algorithms.",
"What is the Convoy Effect in FCFS scheduling?",
"What is the impact of selecting a very small vs very large time quantum in Round Robin?",
"What is Starvation and how does Aging solve it?",
"Distinguish Preemptive from Non-Preemptive scheduling."
]
}
],

"Process Synchronization": [
{
title: "Process Synchronization & Critical Section",
youtube: "Gate Smashers Process Synchronization",
notes: [
"Race Condition: A situation where multiple concurrent processes/threads access and manipulate shared data, and the final outcome depends on the execution order.",
"Critical Section Problem: A section of code where shared resources (variables, memory) are modified.",
"Three Mandatory Requirements for Critical Section solution: 1) Mutual Exclusion, 2) Progress, 3) Bounded Waiting (plus Hardware Independence).",
"Mutex (Mutual Exclusion Lock): A locking mechanism (binary: lock/unlock) owned by one thread at a time.",
"Semaphore: A synchronization integer tool introduced by Dijkstra accessed via atomic operations wait() (P) and signal() (V). Counting Semaphore (integer >= 0 for N resources) and Binary Semaphore (0 or 1).",
"Classic Synchronization Problems: Producer-Consumer (Bounded Buffer), Readers-Writers Problem, Dining Philosophers Problem."
],
syntax: `-- Semaphore Primitives (Atomic)
wait(Semaphore S) {
    while (S <= 0); // busy wait
    S--;
}

signal(Semaphore S) {
    S++;
}`,
example: `// Producer-Consumer with Semaphores
Semaphore mutex = 1;
Semaphore empty = N; // slots available
Semaphore full  = 0; // items available

// Producer:
wait(empty);
wait(mutex);
// Add item to buffer
signal(mutex);
signal(full);

// Consumer:
wait(full);
wait(mutex);
// Remove item from buffer
signal(mutex);
signal(empty);`,
practice: [
"LeetCode The Dining Philosophers",
"LeetCode Building H2O",
"LeetCode Print FooBar Alternately"
],
interview: [
"What is a Critical Section and what are the 3 criteria to solve it?",
"What is the difference between Mutex and Semaphore?",
"What is a Race Condition? Give a real-world coding example.",
"Explain the Producer-Consumer problem and how semaphores resolve it.",
"What is Peterson's Algorithm and does it work on modern out-of-order CPUs?"
]
}
],

"Deadlock": [
{
title: "Deadlocks: Detection, Prevention & Avoidance",
youtube: "Gate Smashers Deadlock in Operating System",
notes: [
"Deadlock: A situation where a set of processes are blocked because each process is holding a resource and waiting for another resource held by another process in the set.",
"Four Coffman Conditions (Must all hold simultaneously for deadlock): 1) Mutual Exclusion, 2) Hold and Wait, 3) No Preemption, 4) Circular Wait.",
"Deadlock Handling Strategies: 1) Ignorance (Ostrich Algorithm - used by Linux/Windows), 2) Prevention (invalidate at least one Coffman condition), 3) Avoidance (Banker's Algorithm using safe state check), 4) Detection & Recovery (Wait-for Graph cycle detection; kill process or preempt resources).",
"Banker's Algorithm: Resource Allocation Algorithm that ensures the system never enters an Unsafe State. Uses vectors: Available, Max, Allocation, Need (Need = Max - Allocation)."
],
syntax: `-- Need Matrix Formula:
Need[i][j] = Max[i][j] - Allocation[i][j]

Safety Algorithm Rule:
If Need[i] <= Available:
    Available = Available + Allocation[i]
    Finish[i] = True`,
example: `/* Banker's Safe Sequence Calculation Example:
Processes: P0, P1, P2
Available: [3, 3, 2]
If P1's Need <= Available, allocate P1, return its resources.
Safe Sequence = <P1, P0, P2> -> System is in a SAFE state. */`,
practice: [
"GeeksforGeeks Banker's Algorithm",
"Deadlock Identification on GateOverflow"
],
interview: [
"What is Deadlock and what are the 4 Coffman conditions required for it?",
"How does Deadlock Prevention differ from Deadlock Avoidance?",
"Explain Banker's Algorithm with an example of Safe State vs Unsafe State.",
"What is the Ostrich Algorithm?",
"What methods can the OS use to recover from a detected deadlock?"
]
}
],

"Memory Management": [
{
title: "Memory Management: Allocation & Fragmentation",
youtube: "Gate Smashers Memory Management",
notes: [
"Logical vs Physical Address Space: Logical address (Virtual address) generated by CPU; Physical address loaded into Memory Address Register (MAR). Converted by Memory Management Unit (MMU) using base/relocation register.",
"Contiguous Allocation: Each process is contained in a single contiguous section of memory.",
"Dynamic Storage-Allocation Strategies: First Fit (allocate first hole big enough - fast), Best Fit (allocate smallest hole big enough - produces tiny leftover holes), Worst Fit (allocate largest hole - produces largest leftover hole).",
"Fragmentation: Internal Fragmentation (allocated memory is slightly larger than requested; space inside block is wasted); External Fragmentation (total free memory satisfies request, but is non-contiguous / broken into small chunks). Solved via Compaction or Paging."
],
syntax: `-- Address Translation via Relocation Register
Logical Address (Generated by CPU)
        ↓
    [ + Base / Relocation Register ]
        ↓
Physical Address (Sent to Main Memory RAM)`,
example: `/* Memory Partition:
Partitions: [100KB, 500KB, 200KB, 300KB, 600KB]
Request: 212KB
- First Fit: Allocates in 500KB partition (First valid)
- Best Fit: Allocates in 300KB partition (Closest fit)
- Worst Fit: Allocates in 600KB partition (Largest block) */`,
practice: [
"GeeksforGeeks Memory Allocation Algorithms",
"Memory Partitioning Quiz on Sanfoundry"
],
interview: [
"What is the difference between Logical Address and Physical Address?",
"What is the role of the MMU (Memory Management Unit)?",
"Distinguish between Internal Fragmentation and External Fragmentation.",
"Compare First-Fit, Best-Fit, and Worst-Fit allocation strategies.",
"What is Compaction and why is it expensive?"
]
}
],

"Virtual Memory & Paging": [
{
title: "Virtual Memory, Paging & Segmentation",
youtube: "Gate Smashers Paging in Operating System",
notes: [
"Virtual Memory: Separation of user logical memory from physical memory, allowing execution of processes that are not completely in physical memory.",
"Paging: Non-contiguous memory allocation method. Logical address space is divided into fixed-size blocks called Pages; Physical memory is divided into fixed-size blocks called Frames (Page Size = Frame Size, typically 4KB).",
"Page Table: Maps Page Number (p) to Frame Number (f). Physical Address = (Frame Number * Frame Size) + Page Offset (d).",
"TLB (Translation Lookaside Buffer): High-speed associative hardware cache storing recently used Page-to-Frame translations to avoid two-memory-access penalty.",
"Effective Memory Access Time (EMAT): EMAT = (Hit Ratio * (TLB Time + Memory Time)) + ((1 - Hit Ratio) * (TLB Time + 2 * Memory Time)).",
"Segmentation: Memory management scheme supporting user view of memory (functions, objects, arrays) as variable-sized segments defined by Base and Limit registers."
],
syntax: `-- Logical Address Translation
Logical Address: [ Page Number (p) | Offset (d) ]
                         ↓
                 [ Page Table Lookup ]
                         ↓
Physical Address: [ Frame Number (f) | Offset (d) ]`,
example: `/* EMAT Calculation Example:
TLB Access Time = 20ns, Memory Access Time = 100ns, TLB Hit Ratio = 90%
EMAT = 0.90 * (20 + 100) + 0.10 * (20 + 100 + 100)
     = 0.90 * 120 + 0.10 * 220
     = 108 + 22 = 130 ns */`,
practice: [
"Paging and Address Translation Numericals",
"GateOverflow Virtual Memory Questions"
],
interview: [
"What is Paging and how does it eliminate external fragmentation?",
"What is TLB (Translation Lookaside Buffer) and how does it improve memory access time?",
"What is a Page Fault and what sequence of steps does the OS take upon a page fault?",
"What is Thrashing and what causes it?",
"Compare Paging vs Segmentation."
]
}
],

"Page Replacement Algorithms": [
{
title: "Page Replacement Algorithms",
youtube: "Gate Smashers Page Replacement Algorithms",
notes: [
"Page Replacement: When a page fault occurs and no free frame is available, the OS must select a victim frame to swap out to disk.",
"FIFO (First-In, First-Out): Replaces oldest loaded page. Simple, but suffers from Belady's Anomaly (increasing frame count can increase page faults!).",
"Optimal Page Replacement (OPT / MIN): Replaces the page that will not be used for the longest period in the future. Theoretical benchmark (impossible to implement without future knowledge).",
"LRU (Least Recently Used): Replaces the page that has not been used for the longest period in the past. High performance, implemented using Counters or Stack.",
"Belady's Anomaly: An anomaly where allocating more physical frames results in more page faults under FIFO."
],
syntax: `-- Reference String Analysis:
Reference: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2
Frames Available: 3
Algorithms: FIFO vs LRU vs Optimal`,
example: `/* LRU Example (3 Frames):
String: 7, 0, 1, 2, 0, 3
Step 1: [7] -> Miss
Step 2: [7, 0] -> Miss
Step 3: [7, 0, 1] -> Miss
Step 4: [2, 0, 1] -> Miss (7 replaced as least recently used)
Step 5: [2, 0, 1] -> Hit (0 reused)
Step 6: [2, 0, 3] -> Miss (1 replaced) */`,
practice: [
"GeeksforGeeks Page Replacement Problems",
"LeetCode LRU Cache Implementation"
],
interview: [
"Explain FIFO, LRU, and Optimal page replacement algorithms.",
"What is Belady's Anomaly? Which algorithms are immune to it?",
"How is LRU cache implemented in software (Hash Map + Doubly Linked List)?",
"What is the Working Set Model?",
"What is Dirty Bit (Modify Bit) in page replacement?"
]
}
],

"Disk Scheduling": [
{
title: "Disk Scheduling Algorithms",
youtube: "Gate Smashers Disk Scheduling Algorithms",
notes: [
"Disk Scheduling: Determines the order in which disk I/O requests are serviced to minimize Disk Head Seek Time.",
"FCFS: Requests served in arrival order. Fair, but high seek time.",
"SSTF (Shortest Seek Time First): Selects request closest to current head position. Lower average seek time, but can cause starvation for distant tracks.",
"SCAN (Elevator Algorithm): Disk arm moves in one direction servicing all requests until reaching the end, then reverses direction.",
"C-SCAN (Circular SCAN): Moves in one direction servicing requests until the end, then immediately returns to the beginning without servicing requests on return trip.",
"LOOK & C-LOOK: Variations of SCAN/C-SCAN that only go as far as the final request in each direction rather than the physical disk end."
],
syntax: `-- Disk Seek Time Calculation:
Total Head Movement = Sum of absolute differences between consecutive serviced tracks.
Seek Time = Total Head Movement * Seek Time per cylinder.`,
example: `/* Request Queue: [98, 183, 37, 122, 14, 124, 65, 67]
Initial Head: 53
SSTF Order: 53 -> 65 -> 67 -> 37 -> 14 -> 98 -> 122 -> 124 -> 183
Total Head Movement = 236 cylinders */`,
practice: [
"GateOverflow Disk Scheduling Practice",
"Sanfoundry Disk Algorithms MCQs"
],
interview: [
"Why is Disk Scheduling needed in an Operating System?",
"Compare SSTF, SCAN, and C-SCAN algorithms.",
"What is the advantage of LOOK and C-LOOK over SCAN and C-SCAN?",
"What are Seek Time, Rotational Latency, and Transfer Time in disk access?"
]
}
],

"System Calls & IPC": [
{
title: "System Calls & Inter-Process Communication (IPC)",
youtube: "Gate Smashers Inter Process Communication",
notes: [
"System Calls: The programmatic interface between a running program and the OS kernel.",
"Categories of System Calls: Process Control (fork, exec, exit, wait), File Manipulation (open, read, write, close), Device Management (ioctl, read), Information Maintenance (getpid, alarm), Communication (pipe, shmget, socket).",
"Inter-Process Communication (IPC): Mechanism allowing processes to communicate and synchronize actions.",
"Two Main Models of IPC: 1) Shared Memory (processes share a common memory region; fast, zero copying, requires user synchronization), 2) Message Passing (messages exchanged via kernel mailboxes/queues; slower due to kernel overhead, useful in distributed systems).",
"Pipes: Unidirectional communication channel in Unix (Ordinary anonymous pipes between parent-child; Named Pipes/FIFOs between unrelated processes)."
],
syntax: `-- IPC Models Comparison
1. Shared Memory Model:
   Process A <---> [ Shared Memory Region ] <---> Process B

2. Message Passing Model:
   Process A ---> [ Kernel Message Queue ] ---> Process B`,
example: `// Unix Pipe Example in C
#include <stdio.h>
#include <unistd.h>

int main() {
    int fd[2]; // fd[0]=read, fd[1]=write
    pipe(fd);
    if (fork() == 0) {
        close(fd[0]);
        write(fd[1], "Hello Parent", 12);
    } else {
        close(fd[1]);
        char buf[20];
        read(fd[0], buf, 12);
        buf[12] = '\\0';
        printf("Received: %s\\n", buf);
    }
    return 0;
}`,
practice: [
"Linux System Calls Practice",
"GeeksforGeeks IPC Mechanisms"
],
interview: [
"What is a System Call and how does it transition from user space to kernel space?",
"Explain Shared Memory vs Message Passing IPC models.",
"What is a Pipe in Unix and what is the difference between Anonymous and Named Pipes?",
"What is a Socket in network IPC?"
]
}
],

"Common OS Interview Questions": [
{
title: "Top Frequently Asked OS Interview Questions",
youtube: "Gate Smashers OS Interview Questions",
notes: [
"Comprehensive revision checklist of the most common OS questions asked in campus and technical placement interviews.",
"1. Difference between Process, Thread, and Program.",
"2. Virtual Memory, Paging, TLB, Page Fault Handling.",
"3. Deadlock conditions, Banker's Algorithm, Prevention vs Avoidance.",
"4. Mutex vs Semaphore vs Spinlock.",
"5. CPU Scheduling algorithms and Convoy effect.",
"6. File systems, Inodes, and Disk scheduling."
],
syntax: `-- Quick Cheat Sheet:
Process    = Heavyweight, separate address space
Thread     = Lightweight, shared address space
Paging     = Fixed size blocks, solves external fragmentation
Deadlock   = Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait`,
example: `/* Top 5 Quick Answers:
Q: Why is Virtual Memory larger than RAM?
A: Pages are stored on secondary disk storage (swap space) and loaded on demand.

Q: What is a Spinlock?
A: A lock where a thread loops repeatedly ("spins") checking lock availability instead of sleeping. Useful for low-wait scenarios. */`,
practice: [
"LeetCode Concurrency",
"InterviewBit OS Questions",
"GeeksforGeeks Top 50 OS Interview Questions"
],
interview: [
"Explain the complete boot process of an Operating System (BIOS/UEFI -> MBR/GPT -> Bootloader -> Kernel -> Init).",
"What is an Inode in Unix file systems?",
"What is Copy-on-Write (COW) in fork()?",
"What is the difference between Multiprogramming, Multiprocessing, and Multitasking?",
"What is a Memory Leak and how does the OS/Garbage Collector handle it?"
]
}
]

};
