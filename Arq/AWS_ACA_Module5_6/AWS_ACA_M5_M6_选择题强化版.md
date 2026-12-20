# AWS ACA v3 — Module 5 + Module 6 选择题强化版（无实操）

> 只保留选择题会考的知识：定义、区别、场景关键词、限制、数字、NOT/EXCEPT。  
> 已去掉：lab、console 操作、CLI 命令、部署步骤、实验步骤。  
> 老师 NO 范围：Module 5 的 **EC2 Image Builder**、**末尾总结最后 3 页**；Module 6 的 **65–74 页**。  
> （Module 6 不同版本页码可能偏移，以你 108 页 PDF 的对应标题为准。）

---

## 0. 关键词 → 答案速查（考试最值钱的一页）

### Module 5

| 题干关键词 | 正确选项 |
|---|---|
| 完全控制 OS/处理器、任意 workload | **Amazon EC2** |
| 运行容器、无需管理服务器 | **AWS Fargate** |
| 简单 VPS、低且可预测的月费 | **Amazon Lightsail** |
| PaaS、只关注应用 | **AWS Elastic Beanstalk** |
| 无服务器函数 | **AWS Lambda** |
| 多个 Linux EC2 共享文件系统 | **Amazon EFS** |
| 多个 Windows EC2 共享文件系统、SMB/AD | **FSx for Windows File Server** |
| 临时本地存储、cache/scratch | **Instance store** |
| 单实例持久化块存储、可快照 | **Amazon EBS** |
| 能 stop、改 instance type、根设备最大 16 TiB | **EBS-backed** |
| 不能 stop、不能改类型、根设备最大 10 GiB | **Instance store-backed** |
| 为已有实例推荐合适 type/size | **AWS Compute Optimizer** |
| 容忍中断、无状态、最省钱 | **Spot Instances** |
| 保证某个 AZ 有容量 | **On-Demand Capacity Reservations** |
| 未来某段时间预留 GPU 跑 ML | **EC2 Capacity Blocks for ML** |
| 使用已有 server-bound Windows 许可证 | **Dedicated Hosts** |
| 长期稳定 + 同家族/同 Region + 可改 size | **EC2 Instance Savings Plans** |
| 最灵活的承诺用量、跨服务/Region/家族 | **Compute Savings Plans** |
| 不想承诺、突发/短期 | **On-Demand** |
| 安全柱：自动化保护 compute | **Security** |
| 性能柱：right-size、选最佳 compute | **Performance Efficiency** |
| 成本柱：选对资源/定价模型 | **Cost Optimization** |
| 可持续柱：最少硬件、低影响实例 | **Sustainability** |

### Module 6

| 题干关键词 | 正确选项 |
|---|---|
| 属性不可预测、key-value、互联网规模、横向扩展 | **Amazon DynamoDB** |
| 关系型、OLTP、托管、常见引擎 | **Amazon RDS** |
| 关系型、最高可用/性能、15 副本、64 TiB | **Amazon Aurora** |
| 负载不可预测、自动启停/扩缩 | **Aurora Serverless** |
| 高可用 + 自动 failover | **RDS Multi-AZ** |
| 读扩展、异步复制 | **Read replicas** |
| 应用连接耗尽、Lambda 连接多、连接池/failover/IAM | **Amazon RDS Proxy** |
| 任意时间点恢复 | **Automated backups** |
| 保留到手动删除、可跨账户共享 | **Database snapshot** |
| PB 级分析、OLAP、列式数据仓库 | **Amazon Redshift** |
| MongoDB 兼容、JSON 文档 | **Amazon DocumentDB** |
| Cassandra 兼容、wide-column | **Amazon Keyspaces** |
| Redis 兼容、durable in-memory | **Amazon MemoryDB for Redis** |
| 图数据、推荐/欺诈检测 | **Amazon Neptune** |
| 时序数据、IoT 趋势 | **Amazon Timestream** |
| 不可变、可验证的 ledger/审计 | **Amazon QLDB** |
| 同引擎迁移 | **DMS homogeneous migration** |
| 不同引擎迁移，先转 schema | **SCT + AWS DMS** |
| 盘点本地数据库资产、找迁移路径 | **AWS DMS Fleet Advisor** |
| 连接池 + 更快 failover + Secrets Manager | **RDS Proxy** |
| 性能柱：按数据特征/访问模式选数据库 | **Performance Efficiency** |
| 安全柱：KMS、加密静态数据 | **Security** |
| 成本柱：按数据选 type/size/number | **Cost Optimization** |
| 没有用户名密码、用 IAM 认证 | **DynamoDB** |

---

## 1. Module 5 选择题必背结论

### 1.1 计算服务类别

| 类别 | 服务 | 关键句 |
|---|---|---|
| VM | EC2 | 控制力最强、可自定义 OS/CPU |
| 容器 | ECS、EKS | 运行 Docker/Kubernetes 容器 |
| 无服务器容器 | Fargate | 不用管理服务器 |
| VPS | Lightsail | 简单、固定月费、适合小型网站/应用 |
| PaaS | Elastic Beanstalk | 你管应用，AWS 管平台 |
| Serverless 函数 | Lambda | 事件驱动、无需管理服务器 |

**选择题原则**：VM/容器/VPS → 更多基础设施控制；PaaS/Serverless → 更快部署、更少管理。  
**EC2 是 IaaS**；需要“完全控制”或“运行任何 workload”时选 EC2。

### 1.2 EC2 + AMI

- EC2 实例运行在物理主机上，主机位于 **Availability Zone**；Hypervisor 让实例访问 CPU、内存、存储、网络。
- 启动实例的核心配置：**AMI + instance type + network/security group + storage**；需要调 AWS API 时还要 **IAM role**。
- 适用 EC2：需要完全控制计算资源、运行任意 workload、需要多种成本优化选项。

**AMI 的 3 项内容**
1. root volume 模板（OS + 已安装软件）
2. launch permissions（哪些账户可以使用）
3. block device mappings（启动时附加哪些卷）

**AMI 的 3 个好处**：Repeatability、Reusability、Recoverability。  
**选 AMI 5 项**：Region、OS、根设备存储类型、架构、虚拟化类型（**HVM 最好**）。  
**AMI 来源**：Quick Start（AWS）、My AMIs、Marketplace、Community AMIs（未验证，风险自负）。

| 对比 | EBS-backed | Instance store-backed |
|---|---|---|
| 启动 | 更快 | 更慢 |
| 根设备最大 | **16 TiB** | **10 GiB** |
| stop | 可以 | 不可以 |
| 改 instance type | 可以（先 stop） | 不可以 |
| 费用 | 实例 + EBS + AMI 快照 | 实例 + S3 |
| 数据 | 持久 | 临时 |

- 实例生命周期：pending → running；可 reboot/stop/start/terminate；EBS-backed 支持 hibernate。
- instance store 数据：**reboot 保留，stop/terminate 丢失**。
- AMI 不会自动更新正在运行的实例；要重新配置实例后再做新 AMI。
- ⛔ **EC2 Image Builder 老师 NO**。

### 1.3 Instance type

- 名称：**family + generation + processor family + additional capabilities + size**  
  例：**c7gn.xlarge** = compute family，第 7 代，Graviton，网络/EBS 优化，xlarge。
- 家族：M/T/Mac（general）、C（compute）、I/D/H（storage）、R/X/Z（memory）、P/G/F/Inf/Trn/DL（accelerated）、Hpc（HPC optimized）。
- 一般规律：**同家族代数越高，性价比越好**；不是每个名称都带处理器/附加能力字母。
- 现有实例优化：**AWS Compute Optimizer**；结论：Under-provisioned / Over-provisioned / Optimized / None。
- 新实例的选择工具：EC2 控制台 Instance Types page。

### 1.4 存储

| 存储 | 根卷 | 单实例数据卷 | 多 Linux 共享 | 多 Windows 共享 |
|---|---|---|---|---|
| EBS | ✅（仅 SSD-backed） | ✅ | ❌ | ❌ |
| Instance store | ✅ | ✅ | ❌ | ❌ |
| EFS | ❌ | ❌ | ✅ | ❌ |
| FSx for Windows | ❌ | ❌ | ❌ | ✅ |

- **Instance store**：本地临时块存储；buffers、cache、scratch；NVMe 性能更高；不能 stop 的 instance-store-backed 实例只能 reboot/terminate。
- **EBS**：网络附加持久化块存储；同 AZ 挂载；snapshot 存 S3；可加密。
  - SSD：gp2（通用、默认）、io1（最高性能）；HDD：st1（吞吐优化）、sc1（最低成本）；**HDD 不能作 boot volume**。
- **EBS-optimized**：专用网络带宽，减少 EBS I/O 与其他网络流量争用。
- **EFS**：Linux、NFSv4、多实例共享、自动扩展至 PB；Standard 多 AZ，One Zone 单 AZ（约 47% 更便宜）。
- **FSx for Windows**：SMB、NTFS、Active Directory、DFS；多 Windows 实例共享。

### 1.5 User data / metadata（只考概念）

- User data：实例**第一次启动**时的初始化脚本，以 root/Administrator 运行，在实例对网络可用之前执行。
- 可以在 user data 中查询 instance metadata。
- Metadata 在实例内通过 **`http://169.254.169.254/latest/meta-data/`** 获取。
- User data/metadata 可用于让 Auto Scaling 启动的实例获取自己的 MAC、public IP、instance ID 等。

### 1.6 Pricing / 容量

| 方式 | 关键得分点 |
|---|---|
| On-Demand | 无承诺、按需付费；突发/实验/短期 |
| Reserved | 1 或 3 年承诺，折扣；稳定负载 |
| Savings Plans | 承诺每小时用量；更灵活 |
| Spot | 闲置容量；可中断（**提前 2 分钟**通知）；容错/无状态/灵活 |
| Dedicated Instances | 单租户硬件；按实例计费 |
| Dedicated Hosts | 独享整台物理机；按 host 计费；可见 socket/core/host ID；支持自带许可证 |

- **Compute Savings Plans**：最灵活，可跨 EC2/Lambda/Fargate、Region、family。
- **EC2 Instance Savings Plans**：绑定 Region + family，但**family 内可改 size**。
- **On-Demand Capacity Reservations**：保证特定 AZ 容量；它本身不是折扣型购买方式（可再结合 Savings Plans/RI 降低成本）。
- **Capacity Blocks for ML**：未来预留 GPU 实例。
- **Reserved Instances vs Capacity Reservations**：前者是价格承诺；后者是容量保证。
- 成本优化组合：稳定 → RI/Savings Plans；有状态突发 → On-Demand；容错无状态 → Spot。

### 1.7 Well-Architected（6 pillars）

Operational Excellence、Security、Reliability、Performance Efficiency、Cost Optimization、Sustainability。

- Security：自动化 compute protection、控制流量、security group、Silver/Golden AMI。
- Performance Efficiency：选最适合的 compute、right-size。
- Cost Optimization：选对 type/size/number、选对 pricing model。
- Sustainability：最少硬件、低影响实例、尽量托管。

---

## 2. Module 5 自测题（24 题）

**Q1.** A company needs full control of the OS and processor type and wants to run almost any type of workload. Which service should it use?  
A. AWS Lambda  
B. AWS Elastic Beanstalk  
C. Amazon EC2  
D. Amazon Lightsail

**Q2.** Which statement best describes the difference among compute categories?  
A. Serverless gives more infrastructure control than EC2.  
B. PaaS/serverless prioritize faster deployment and less infrastructure management.  
C. Lightsail is a serverless function service.  
D. ECS always runs without servers.

**Q3.** A team wants to run containers without managing servers. Which AWS service is designed for this?  
A. Amazon EC2  
B. Amazon ECS  
C. AWS Fargate  
D. Amazon Lightsail

**Q4.** Which three items are provided by an AMI?  
A. Instance type, key pair, security group  
B. Root volume template, launch permissions, block device mappings  
C. VPC, subnet, route table  
D. IAM role, user data, metadata

**Q5.** Which is NOT a benefit of using AMIs?  
A. Repeatability  
B. Reusability  
C. Recoverability  
D. Automatically patching running instances

**Q6.** An administrator must change the instance type of instances launched from a mix of EBS-backed and instance store-backed AMIs. Which method is valid?  
A. Stop all instances and change all types.  
B. Stop only the EBS-backed instances, change their type, then start them.  
C. Change the type while the instances are running.  
D. Recreate all instances from the original AMIs without stopping them.

**Q7.** Which statement is true for instance store-backed instances?  
A. They can be stopped and restarted.  
B. Their root device can be up to 16 TiB.  
C. They cannot be stopped; they can only be rebooted or terminated.  
D. Their data persists after termination.

**Q8.** Which AMI virtualization type is recommended for best performance?  
A. HVM  
B. PV  
C. SMB  
D. NFS

**Q9.** Which AMI source is NOT verified by AWS and should be used at your own risk?  
A. Quick Start  
B. My AMIs  
C. AWS Marketplace  
D. Community AMIs

**Q10.** Which parsing of **c7gn.xlarge** is correct?  
A. Compute family, 7th generation, Graviton, network/EBS optimized, xlarge size  
B. General purpose, 7th generation, GPU, no network, large size  
C. Compute family, 7th size, ARM, only EBS optimized, xlarge  
D. Memory family, 7th generation, Graviton, network optimized, xlarge

**Q11.** A workload needs high sequential read/write on very large local datasets and tens of thousands of low-latency random IOPS. Which family fits best?  
A. Compute optimized  
B. Memory optimized  
C. Storage optimized  
D. Accelerated computing

**Q12.** Which service recommends optimal instance types/sizes for existing EC2 workloads?  
A. AWS Cost Explorer  
B. AWS Compute Optimizer  
C. AWS Trusted Advisor  
D. EC2 Instance Types page

**Q13.** Which can be used as an EC2 root volume?  
A. Amazon EFS  
B. Amazon FSx for Windows  
C. HDD-backed EBS or EFS  
D. SSD-backed EBS or instance store

**Q14.** Multiple Linux EC2 instances across Availability Zones must share the same file system. Which service should be used?  
A. Amazon EBS  
B. Instance store  
C. Amazon EFS  
D. Amazon FSx for Windows

**Q15.** Multiple Windows instances need shared file storage with Active Directory and SMB support. Which service fits?  
A. Amazon EFS  
B. Amazon FSx for Windows File Server  
C. Instance store  
D. Amazon EBS

**Q16.** Which statement about instance store is true?  
A. Data survives a reboot but is lost after stop or terminate.  
B. Data persists independently of the instance lifecycle.  
C. It can be mounted by multiple Linux instances at once.  
D. It can be used as a shared Windows file system.

**Q17.** Which EBS volume type is throughput-oriented for frequently accessed big data and cannot be a boot volume?  
A. gp2  
B. io1  
C. st1  
D. sc1

**Q18.** Which feature gives an EC2 instance a dedicated network connection to attached EBS volumes?  
A. Placement group  
B. Enhanced networking  
C. Instance store  
D. EBS-optimized

**Q19.** An application must retrieve the MAC address of each EC2 instance launched by an Auto Scaling group. What should it use?  
A. An Elastic IP address  
B. User data to query instance metadata  
C. A security group  
D. An AMI launch permission

**Q20.** A workload will run for at least one year in the same Region. It is mostly steady, but occasionally needs a larger instance size in the same family. Which option gives the lowest cost?  
A. Dedicated Hosts  
B. Compute Savings Plans  
C. EC2 Instance Savings Plans  
D. On-Demand Instances

**Q21.** A fault-tolerant, stateless batch workload can be interrupted. Which pricing option is most cost-effective?  
A. Spot Instances  
B. On-Demand Instances  
C. Reserved Instances  
D. Dedicated Instances

**Q22.** A company must guarantee it can obtain On-Demand capacity in a specific Availability Zone. Which option should it use?  
A. Savings Plans  
B. Reserved Instances  
C. Spot Instances  
D. On-Demand Capacity Reservations

**Q23.** A company must control physical server placement and use its existing server-bound Windows Server licenses. Which option fits?  
A. Dedicated Instances  
B. Dedicated Hosts  
C. Spot Instances  
D. Reserved Instances

**Q24.** Which is NOT one of the AWS Well-Architected Framework pillars?  
A. Operational Excellence  
B. Reliability  
C. Scalability  
D. Sustainability

### 答案与解析（M5）

1. **C** — EC2 是 IaaS，提供完整控制。
2. **B** — PaaS/Serverless 快速部署、少管基础设施；VM/容器/VPS 控制力更强。
3. **C** — Fargate 是无服务器容器计算平台。
4. **B** — AMI = root volume template + launch permissions + block device mappings。
5. **D** — AMI 不会自动给运行中的实例打补丁；需要更新后再创建新 AMI。
6. **B** — EBS-backed 可 stop 后改类型；instance store-backed 不能 stop，也不能改类型。
7. **C** — instance-store-backed 只能 reboot 或 terminate。
8. **A** — HVM 性能最好。
9. **D** — Community AMIs 未经 AWS 验证。
10. **A** — c=compute family；7=generation；g=Graviton；n=network/EBS optimized；xlarge=size。
11. **C** — storage optimized 面向大本地数据集、顺序吞吐、高 IOPS。
12. **B** — Compute Optimizer 分析利用率并建议 type/size。
13. **D** — 根卷只能是 SSD-backed EBS 或 instance store。
14. **C** — EFS 是 Linux 多实例共享文件系统。
15. **B** — FSx for Windows 支持 SMB/AD。
16. **A** — instance store 重启保留，stop/terminate 丢失。
17. **C** — st1 是 throughput-optimized HDD，不能 boot。
18. **D** — EBS-optimized 提供专用带宽。
19. **B** — 用 user data 查询 instance metadata（169.254.169.254）。
20. **C** — EC2 Instance Savings Plans 绑定 Region/family，但 family 内可改 size。
21. **A** — Spot 适合容错、可中断、无状态。
22. **D** — ODCR 保证特定 AZ 容量；Reserved/Savings Plans 主要是折扣。
23. **B** — Dedicated Hosts 提供物理主机可见性和 license 绑定能力。
24. **C** — Scalability 不是 pillar；其余都是。

---

## 3. Module 6 选择题必背结论

### 3.1 架构师视角 + 4 个考虑

- 评估数据库选项，优化性能；保护数据，确保 durable、安全。
- **Scalability**、**Storage requirements**、**Data characteristics**、**Durability**（含法规/数据驻留）。
- 容量规划：分析当前容量 → 预测需求 → 决定 vertical/horizontal/both。
- Vertical：升级单台资源，复杂且可能停机；Horizontal：增加节点数量，通常不停机。

### 3.2 关系型 vs 非关系型

| | 关系型 | 非关系型（NoSQL） |
|---|---|---|
| 结构 | 行列、表格 | key-value、document、graph、wide-column、in-memory、search |
| Schema | 严格 | 灵活 |
| 优点 | 完整性、SQL、易用 | 灵活、高扩展、高性能 |
| 用例 | OLTP、事务、关系型迁移 | 缓存、JSON 文档、毫秒级、高吞吐 |
| 查询 | joins | 针对访问模式优化 |

- ACID：Atomic、Consistent、Isolated、Durable。
- 选择取决于数据模型和访问模式，不是 SQL vs NoSQL 偏好。

### 3.3 托管责任

| 任务 | On-prem | EC2 自建 | Managed（RDS/Aurora） |
|---|---|---|---|
| 机房/硬件/网络 | 客户 | AWS | AWS |
| OS 安装/补丁 | 客户 | 客户 | AWS |
| DB 安装/补丁 | 客户 | 客户 | AWS |
| 备份/HA/扩展 | 客户 | 客户 | AWS |
| 应用/查询优化 | 客户 | 客户 | **客户** |

**选择题陷阱**：托管服务减少的是数据库/OS 运维，**不是**应用/查询优化的责任。

### 3.4 RDS / Aurora

- RDS：完全托管关系型，7 种引擎选项；使用 EBS；AWS 负责 provisioning、补丁、备份、恢复、故障检测/修复。
- 引擎：Aurora MySQL、Aurora PostgreSQL、MySQL、MariaDB、PostgreSQL、Oracle、SQL Server。
- Benefits：Lower administrative burden、Highly scalable、Available and durable、Secure and compliant。
- **Multi-AZ**：同步复制 + 自动 failover → 高可用，不是读扩展。
- **Read replica**：异步复制 → 读扩展，不是自动 failover。
- RDS 安全：私有 VPC、IAM、security group、SSL/TLS、KMS 加密、引擎自带权限。
- **Aurora**：MySQL/PostgreSQL 兼容；最高 **5× MySQL / 3× PostgreSQL**；约 **1/10 成本**；存储自动扩到 **64 TiB**；最多 **15 个读副本**；跨 **3 AZ**。
- Aurora cluster：1 primary（读写）+ 最多 15 replicas（只读）+ shared cluster volume；支持自动 failover。
- **Aurora Serverless**：按需自动启停/扩缩；适合可变负载、新应用、开发测试、容量规划。

### 3.5 RDS Proxy

- 位于应用与数据库之间的完全托管、高可用代理。
- 3 个关键词：**连接池**（connection pooling）、**更快 failover**（Multi-AZ 最多缩短 **66%**）、**IAM + Secrets Manager 认证**。
- 适合：太多连接、Lambda/Serverless 频繁连接、应用无内置连接池。

### 3.6 备份 / 加密

- **Automated backups**：每天快照 + 约每 5 分钟事务日志；PITR；默认 **7 天**、最多 **35 天**；不能直接共享给其他账户。
- **Database snapshots**：手动；保留到删除；可以共享、跨 Region/账户复制。
- 自动备份和手动快照保存在 RDS 管理的 S3 中。
- 跨 Region：复制快照/事务日志，或跨 Region read replica。
- 静态加密：**AWS KMS**（AES-256）；加密实例会同时加密日志/备份/快照。
- 传输加密：SSL/TLS。
- 未加密 → 加密的流程：**snapshot → copy 时启用加密 → restore 新实例**。

### 3.7 DynamoDB

- 完全托管、无服务器、NoSQL；key-value + document；灵活 schema；单毫秒级；自动扩缩。
- 用例：互联网级应用、媒体元数据、游戏平台、高并发、高吞吐。
- 功能：GSI/LSI、Streams、global tables、加密、PITR 35 天、细粒度 IAM。
- 数据模型：table → item → attribute；**partition key 必需，sort key 可选**；两者合成 composite primary key。
- **GSI**：可换 partition key + sort key、可随时增删、最多 20、独立容量、**仅最终一致**。
- **LSI**：partition key 与基表相同、只能建表时创建、最多 5、共享基表读容量、支持强一致。
- **Global tables**：多 Region、多活、任一 Region 可读写。

### 3.8 Purpose-built / fully managed

| 服务 | 关键词 |
|---|---|
| Redshift | 数据仓库、OLAP、列式、PB 级；按本版样本题，不支持 read replicas |
| DocumentDB | MongoDB 兼容、JSON document |
| Keyspaces | Apache Cassandra 兼容、wide-column |
| MemoryDB for Redis | durable in-memory、Redis 兼容 |
| Neptune | 图数据库 |
| Timestream | 时序数据库 |
| QLDB | ledger、不可变、可验证、审计 |

**注意**：Redshift 是关系型数据仓库（OLAP）；六个非关系型 purpose-built 是 DocumentDB、Keyspaces、MemoryDB、Neptune、Timestream、QLDB。

### 3.9 AWS DMS

- 托管迁移/复制服务；源和目标叫 **endpoints**；至少一个 endpoint 在 AWS 上。
- 不能 on-prem → on-prem；源数据库迁移期间可继续运行。
- **Homogeneous**：同引擎迁移；serverless，使用原生工具。
- **Heterogeneous**：不同引擎迁移。
- **SCT / DMS Schema Conversion**：转换 schema 和 SQL 代码；SCT 可标出无法自动转换的 action items。
- **Fleet Advisor**：盘点本地 DB/分析服务器、发现迁移路径。
- DMS 搬数据；SCT 转 schema/代码。

### 3.10 WAF（数据库）

- Performance Efficiency：按数据特征/访问模式选数据库；评估权衡。
- Security：KMS 密钥管理、静态加密。
- Cost Optimization：根据数据选择正确的资源 type/size/number。

---

## 4. Module 6 自测题（30 题）

**Q1.** A company needs a database that supports millions of users, unpredictable item attributes, and horizontal scaling. Which service is the best fit?  
A. Amazon RDS for MySQL  
B. Amazon DynamoDB  
C. Amazon Redshift  
D. Amazon Aurora

**Q2.** Which set of properties is associated with ACID transactions?  
A. Atomic, Consistent, Isolated, Durable  
B. Availability, Consistency, Isolation, Durability  
C. Atomic, Concurrent, Integrated, Distributed  
D. Automatic, Consistent, Isolated, Distributed

**Q3.** Compared with a database on EC2, what is AWS responsible for in a managed database service such as RDS?  
A. Optimizing the customer's application queries  
B. Patching the database software  
C. Writing the application's business logic  
D. Designing the customer's data model

**Q4.** A database must handle a growing number of read requests. Which scaling approach adds more servers and usually avoids downtime?  
A. Vertical scaling  
B. In-place scaling  
C. Horizontal scaling  
D. Storage-only scaling

**Q5.** Which is NOT a supported Amazon RDS database engine?  
A. Amazon Aurora PostgreSQL  
B. MariaDB  
C. Microsoft SQL Server  
D. Amazon DynamoDB

**Q6.** A company needs a highly available RDS database with automatic failover to a standby instance. Which configuration should it use?  
A. Multi-AZ  
B. Read replica  
C. Single-AZ  
D. Aurora Serverless only

**Q7.** A reporting application needs to offload many read queries from the primary database without changing the engine. Which feature should be used?  
A. Multi-AZ  
B. Read replica  
C. Automated backups  
D. RDS Proxy

**Q8.** Many Lambda functions open and close database connections rapidly, exhausting available connections. Which service should be placed between the functions and the database?  
A. Amazon S3  
B. AWS DMS  
C. Amazon RDS Proxy  
D. AWS Schema Conversion Tool

**Q9.** Which feature allows restoration of an RDS database to a specific point in time?  
A. Database snapshot only  
B. Automated backups  
C. Multi-AZ  
D. Read replica

**Q10.** A company must share an RDS backup with another AWS account. Which backup type can be shared directly?  
A. Automated backup  
B. Read replica  
C. Multi-AZ standby  
D. Database snapshot

**Q11.** An RDS database is unencrypted. Which sequence creates an encrypted backup?  
A. Enable encryption on the running DB without a snapshot.  
B. Take a snapshot and restore it directly.  
C. Take a snapshot, copy it with encryption enabled, then restore from the encrypted copy.  
D. Create a read replica and delete the original.

**Q12.** Which is NOT an RDS security best practice?  
A. Run the database in a private VPC  
B. Use security groups to control access  
C. Use TLS for connections  
D. Embed database passwords in application source code

**Q13.** An application needs a highly available relational database, 8 TB initial storage, 8 read replicas, and automatic storage scaling. Which option meets the requirements?  
A. Amazon DynamoDB  
B. Amazon Neptune  
C. Amazon Aurora  
D. Amazon Redshift

**Q14.** A new application has unpredictable usage and sometimes needs to scale to zero. Which Aurora option is most appropriate?  
A. Aurora Serverless  
B. Aurora Multi-AZ with a fixed instance  
C. Aurora read replicas only  
D. Aurora with a single large instance

**Q15.** In DynamoDB, which statement about primary keys is correct?  
A. A sort key is always required.  
B. A partition key is required; a sort key is optional.  
C. Only a sort key is required.  
D. DynamoDB tables cannot have a composite key.

**Q16.** Which statement describes a Local Secondary Index (LSI)?  
A. It can use a different partition key and only eventual consistency.  
B. It can be added or removed at any time.  
C. Its maximum number per table is 20.  
D. It uses the same partition key as the base table and must be created with the table.

**Q17.** Which DynamoDB feature provides multi-Region, multi-active replication?  
A. DynamoDB Streams  
B. Point-in-time recovery  
C. Global tables  
D. Local secondary indexes

**Q18.** Which AWS service is a petabyte-scale, columnar data warehouse designed for OLAP?  
A. Amazon Redshift  
B. Amazon DocumentDB  
C. Amazon DynamoDB  
D. Amazon Neptune

**Q19.** Which AWS service is a fully managed, MongoDB-compatible JSON document database?  
A. Amazon Keyspaces  
B. Amazon DocumentDB  
C. Amazon MemoryDB  
D. Amazon Timestream

**Q20.** Which AWS service is a managed, Apache Cassandra-compatible wide-column database?  
A. Amazon Neptune  
B. Amazon QLDB  
C. Amazon Keyspaces  
D. Amazon Redshift

**Q21.** Which AWS service is a durable, Redis-compatible in-memory database?  
A. Amazon MemoryDB for Redis  
B. Amazon Timestream  
C. Amazon Neptune  
D. Amazon DocumentDB

**Q22.** Which AWS service is a graph database suited for recommendation engines and fraud detection?  
A. Amazon Neptune  
B. Amazon Keyspaces  
C. Amazon Redshift  
D. Amazon QLDB

**Q23.** Which AWS service is optimized for time-series data from IoT applications?  
A. Amazon QLDB  
B. Amazon MemoryDB  
C. Amazon Timestream  
D. Amazon DocumentDB

**Q24.** Which AWS service maintains an immutable, cryptographically verifiable history of application data changes?  
A. Amazon QLDB  
B. Amazon Neptune  
C. Amazon Timestream  
D. Amazon DynamoDB

**Q25.** A game company is using RDS MySQL but now players create huge numbers of objects with unpredictable attributes. Which service is a better fit?  
A. Amazon Redshift  
B. Amazon Neptune  
C. Amazon DynamoDB  
D. Amazon Aurora MySQL

**Q26.** Which describes an AWS DMS homogeneous migration?  
A. Source and target use different database engines.  
B. Source and target use the same engine; the migration is serverless and uses native tools.  
C. It requires AWS SCT to convert the schema.  
D. It can only migrate to on-premises databases.

**Q27.** A company wants to migrate an on-premises Oracle database to Aurora MySQL. Which approach should it use?  
A. AWS DMS only  
B. AWS SCT only  
C. AWS SCT to convert schema/code, then AWS DMS to migrate data  
D. Amazon S3 Transfer Acceleration only

**Q28.** Which statement about AWS DMS is true?  
A. It can migrate from an on-premises database to another on-premises database.  
B. At least one endpoint must be on an AWS service.  
C. It supports only homogeneous migrations.  
D. The source database must be shut down during migration.

**Q29.** Which database best practice belongs to the Security pillar?  
A. Select a database based on access patterns.  
B. Enforce encryption at rest with AWS KMS.  
C. Right-size the database instance.  
D. Choose the cheapest database type.

**Q30.** Which option is NOT one of the six non-relational purpose-built databases?  
A. Amazon DocumentDB  
B. Amazon Neptune  
C. Amazon Redshift  
D. Amazon Timestream

### 答案与解析（M6）

1. **B** — DynamoDB 是 serverless NoSQL，适合不可预测属性、横向扩展、互联网规模。
2. **A** — ACID = Atomic, Consistent, Isolated, Durable。
3. **B** — 托管服务中 AWS 负责数据库软件补丁；应用/查询优化仍是客户责任。
4. **C** — 增加服务器数量是 horizontal scaling，通常不停机。
5. **D** — DynamoDB 是 NoSQL，不是 RDS 引擎。
6. **A** — Multi-AZ 同步复制 + 自动 failover。
7. **B** — read replica 用于读扩展，异步复制。
8. **C** — RDS Proxy 连接池/连接管理。
9. **B** — automated backups 支持 PITR。
10. **D** — manual snapshot 可直接共享；automated backup 需先复制成 snapshot。
11. **C** — snapshot → copy 时加密 → restore 才得到加密实例/备份。
12. **D** — 密码不应写进代码；其他都是最佳实践。
13. **C** — Aurora 支持 64 TiB 自动扩展、最多 15 个读副本，满足要求；DynamoDB/Neptune 不是关系型，Redshift 不支持 read replicas（按本版样本题）。
14. **A** — Aurora Serverless 按需自动启停/扩缩。
15. **B** — partition key 必需，sort key 可选。
16. **D** — LSI 同 partition key，必须与表一起创建；GSI 才可以不同 partition key。
17. **C** — global tables 多 Region、多活。
18. **A** — Redshift = 数据仓库、OLAP、列式。
19. **B** — DocumentDB = MongoDB 兼容。
20. **C** — Keyspaces = Cassandra 兼容。
21. **A** — MemoryDB for Redis = durable in-memory。
22. **A** — Neptune = 图数据库。
23. **C** — Timestream = 时序数据库。
24. **A** — QLDB = ledger。
25. **C** — 大量对象、不可预测属性 → DynamoDB。
26. **B** — homogeneous = 同引擎，serverless，原生工具。
27. **C** — SCT 转换 schema/code，DMS 迁移数据。
28. **B** — DMS 至少一个 endpoint 在 AWS 上；不能 on-prem → on-prem。
29. **B** — KMS 密钥管理和静态加密属于 Security。
30. **C** — Redshift 是关系型数据仓库（OLAP）；其余是非关系型 purpose-built。

---

## 5. 多选专项（知识检查常见题型）

**MS1.** Which of the following are components of an AMI? **(Choose THREE.)**  
A. Root volume template  
B. Launch permissions  
C. Block device mappings  
D. Key pair  
E. Security group

**MS2.** Which are benefits of using AMIs? **(Choose THREE.)**  
A. Repeatability  
B. Reusability  
C. Recoverability  
D. Automatic multi-AZ deployment  
E. Automatic load balancing

**MS3.** Which are functions of Amazon RDS Proxy? **(Choose THREE.)**  
A. Connection pooling  
B. Faster failover  
C. IAM authentication and Secrets Manager integration  
D. Schema conversion  
E. Container orchestration

**MS4.** Which statements correctly compare Multi-AZ and read replicas? **(Choose TWO.)**  
A. Multi-AZ synchronously replicates data and provides automatic failover.  
B. Read replicas asynchronously replicate data and scale read operations.  
C. Read replicas are the primary mechanism for automatic failover.  
D. Multi-AZ is primarily a read-scaling feature.

**MS5.** Which are characteristics of Amazon DynamoDB? **(Choose THREE.)**  
A. Fully managed and serverless  
B. Supports key-value and document models  
C. Single-digit millisecond performance and automatic scaling  
D. Relational joins and SQL  
E. Requires managing the underlying OS

**MS6.** Which are recommended RDS security practices? **(Choose THREE.)**  
A. Run the database in a private VPC.  
B. Use security groups to control access.  
C. Use KMS to encrypt data at rest.  
D. Place the database in a public subnet.  
E. Hard-code database credentials in application code.

### 多选答案

- **MS1：A、B、C**
- **MS2：A、B、C**
- **MS3：A、B、C**
- **MS4：A、B**
- **MS5：A、B、C**
- **MS6：A、B、C**

---

## 6. 最后看一遍：NOT / EXCEPT 陷阱

- AMI **不会**自动给运行中的实例打补丁。
- Instance store-backed **不能** stop，**不能**改 instance type。
- EBS HDD（st1/sc1）**不能**作 boot volume。
- EFS 是 Linux 共享；FSx for Windows 是 Windows 共享。
- Instance store 数据 **reboot 保留，stop/terminate 丢失**。
- Reserved Instances 主要是折扣/承诺；**Capacity Reservations**才是容量保证。
- Multi-AZ **不是**读扩展；read replica **不是**自动 failover。
- RDS Proxy 不是数据库，也不是迁移工具。
- SCT 转 schema/代码；DMS 搬数据。
- **GSI 只有最终一致**；LSI 可强一致。
- **LSI 不能表创建后再加**；GSI 可以。
- **Automated backup 不能直接共享**；手动 snapshot 可以。
- DynamoDB **没有**传统 RDS 引擎、read replica、Multi-AZ 这些概念；它是 serverless NoSQL。
- **Redshift 不是**六个非关系型 purpose-built 之一；它是关系型数据仓库。
- 托管数据库仍然由客户负责**应用/查询优化**。
- **EC2 Image Builder** 按老师要求 NO；**Module 6 65–74** 按老师要求NO。

---

## 7. 数字速记

- Spot 中断通知：**2 分钟**。
- EBS-backed 根设备：**16 TiB**；instance-store-backed：**10 GiB**。
- RDS 自动备份：默认 **7 天**，最多 **35 天**；日志约每 **5 分钟**。
- RDS Proxy failover：最多缩短 **66%**。
- Aurora：**15** 个读副本、**64 TiB**、**3 AZ**、最高 **5× MySQL / 3× PostgreSQL**、约 **1/10 成本**。
- DynamoDB PITR：**35 天**；GSI 上限 **20**，LSI 上限 **5**。
- EFS One Zone：约低 **47%**（optional）。
- Well-Architected：**6 个 pillars**。

---

## 8. 复习法建议（选择题）

1. 先背“**关键词 → 答案**”两张表。
2. 做 24 + 30 道题，错题只记对应的“触发词”。
3. 看“NOT/EXCEPT 陷阱”和“数字速记”。
4. 老师 NO：M5 Image Builder、M5 最后总结 3 页、M6 65–74；别在这些地方耗时间。

> 说明：你发的 Canvas 链接需登录；本文件按同课程公开同版学生指南和老师考点整理。M5 为 v3.0.3、103 页；M6 的 108 页版可能比公开版多若干页，页码以你 PDF 的标题为准。
