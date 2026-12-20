# AWS Academy Cloud Architecting v3 — 模块 5 + 模块 6 考点总结

> 复习顺序按老师截图里的考点排列。老师明确标注的 **NO** 用“⛔”标出。
>
> 教材对应：
> - **Module 5: Adding a Compute Layer Using Amazon EC2**（公开同版学生指南 v3.0.3，103 页）
> - **Module 6: Adding a Database Layer**（考点内容按 ACA v3 学生指南整理；公开版 v3.0.0 为 96 页，你手上的 108 页新版页码可能略有偏移）
>
> 老师标注：Module 5 的 **EC2 Image Builder = NO**、**末尾总结最后 3 页 NO**；Module 6 的 **(65–74) NO**。页码可能随版本变化，以对应标题为准。

---

## Module 5：Adding a Compute Layer Using Amazon EC2

### 0. 一句话框架

作为架构师，先看 **workload 的性能、安全、成本要求**，再依次选：

**AMI → instance type → storage → 运行方式（user data / 网络 / 安全）→ 购买方式**。

---

### 1. Compute 选项的区别（differentiators）

| 类别 | AWS 服务 | 特点 |
|---|---|---|
| Virtual Machines（虚拟机） | Amazon EC2 | 控制力最强、可自定义 OS/CPU；部署相对慢 |
| Containers（容器） | Amazon ECS、Amazon EKS | 打包应用，兼顾可控性和部署效率 |
| Virtual Private Servers（VPS） | Amazon Lightsail | 简单、固定月费，适合小型网站/应用 |
| PaaS | AWS Elastic Beanstalk | 你只管应用，AWS 管底层平台 |
| Serverless（无服务器） | AWS Lambda、AWS Fargate | 不管理服务器，部署快、运维最少 |

**控制力 vs 部署速度**：VM/容器/VPS 控制力更高；PaaS/Serverless 部署更快、基础设施管理更少。  
**EC2 是 IaaS**：需要完整控制计算资源（OS、处理器类型等）、运行任意 workload 时选它。

---

### 2. Amazon EC2 的结构和适用场景

- EC2 实例是一台运行在物理主机上的 **VM**；物理主机位于某个 **Availability Zone（AZ）**。
- **Hypervisor** 是 AWS 维护的虚拟化层，让实例访问 CPU、内存、存储、网络等真实硬件资源。
- 实例组成：vCPU/内存配置、操作系统、网络、根卷（root volume）+ 可选数据卷、security group、key pair、IAM role（通过 **instance profile** 传给实例）。
- 根卷可用：**SSD-backed EBS** 或 **instance store**。
- 适用场景：需要完全控制计算资源、运行几乎所有类型的工作负载（Web/应用/数据库/媒体服务器、企业应用、生成式 AI 等）、需要成本优化选项。
- 计费：只为使用的容量付费。

**创建/启动实例的 8 个步骤（考试常考）**

1. 选 **AMI**（启动模板）。
2. 选 **instance type**（CPU、内存、存储、网络配置）。
3. 若用 SSH/RDP 连接，指定 **key pair**（公钥 + 私钥）。
4. 配置 **VPC/网络、子网、public IP/DNS**。
5. 指定 **security group**（控制进出实例的端口/流量）。
6. 配置存储：根卷和附加数据卷（instance store 或 EBS）。
7. 如果应用要调用 AWS API，附加 **IAM role**（用 instance profile 传递）。
8. 可选：提供 **user data**，启动时自动执行初始化脚本。

**Key takeaways**
- EC2 让你在云中运行 VM，并按需扩缩容。
- 需要完整控制计算资源、运行任意 workload 时用 EC2。
- 启动实例必须选 **AMI 和 instance type**，并配置网络、安全、存储、user data。

---

### 3. AMI（全部要会；⛔ EC2 Image Builder 不看）

**AMI 提供启动实例所需的信息：**

1. **Root volume 模板**：含 guest OS，以及可能已安装的软件。
2. **Launch permissions**：哪些 AWS 账户可以使用该 AMI（也可公开）。
3. **Block device mappings**：启动时要挂载哪些存储卷。

**三个好处（记关键词）**
- **Repeatability（可重复）**：同一个 AMI 可反复、精确地启动实例。
- **Reusability（可复用）**：同一 AMI 启动的实例配置完全一致。
- **Recoverability（可恢复）**：实例故障后，可从原 AMI 重新启动替代实例；也可把配置好的实例做成 AMI 作为备份。

**选 AMI 看 5 项**：Region、操作系统、根设备存储类型、架构（x86/ARM、32/64 位）、虚拟化类型（**HVM 性能最佳**）。  
**AMI 来源**：Quick Start（AWS 提供）、My AMIs（自己创建）、AWS Marketplace（第三方）、Community AMIs（他人共享，未验证，风险自负）。

**EBS-backed vs Instance Store-backed 对比（高频）**

| 特征 | EBS-backed AMI/实例 | Instance store-backed AMI/实例 |
|---|---|---|
| 启动速度 | 更快 | 较慢（镜像内容从 S3 取回） |
| 根设备最大 | 16 TiB | 10 GiB |
| 能否 stop | 可以 | 不能，只能 reboot 或 terminate |
| 能否改实例类型 | 停机后可以 | 不能（因为不能 stop） |
| 费用 | 实例 + EBS + AMI 的 EBS 快照 | 实例 + S3 保存 AMI |
| 用途 | 持久化数据 | 临时数据 |

**实例生命周期**：launch → pending → running；可 reboot / stop / start / terminate；EBS-backed 支持 stop 和 hibernate。  
- 停止再启动通常会迁移到新主机，public IPv4 可能变化；私有 IP、Elastic IP（以及休眠时的内存）可保留。  
- instance store 数据 **reboot 保留，stop/terminate 丢失**。  
- terminate 后无法连接或恢复。

**创建新 AMI**：从已配置好的“golden instance”创建镜像；EBS-backed 通过创建 image 自动注册；instance-store-backed 需打包上传到 S3 并手动注册。AMI 可复制到其他 Region。

⛔ **EC2 Image Builder 老师说 NO**：只需知道它是自动构建/管理 AMI 的服务，本轮不用背细节。

---

### 4. Instance type 命名与类型

**命名格式：family + generation + processor family + additional capabilities + size**  
例：**c7gn.xlarge**

- **c** = family（compute optimized）
- **7** = 第 7 代；一般代数越高，性能/性价比越好
- **g** = Graviton 处理器
- **n** = 网络与 EBS 优化等附加能力
- **xlarge** = size
- 不是每个类型都带 processor/additional 字母（例：m5d.xlarge）。

**类型家族和典型用途**

| 家族 | 典型用途 | 例子 |
|---|---|---|
| General purpose | Web/应用服务器、企业应用、游戏服务器、开发测试 | M、T、Mac |
| Compute optimized | 批处理、分布式分析、HPC、视频编码 | C |
| Storage optimized | 高性能/NoSQL 数据库、实时分析、事务型负载、大数据 | I、D、H |
| Memory optimized | 内存缓存、高性能数据库、大数据分析 | R、X、Z |
| Accelerated computing | ML/AI、图形处理、HPC | P、G、F、Inf、Trn、DL |
| HPC optimized | 大规模 HPC、深度学习 | Hpc |

**怎么选**
- 兼顾性能与成本；新项目可先略低于需求，再按需调整（避免一开始买太大）。
- 新实例：用 EC2 控制台的 **Instance Types page** 过滤/比较；优先选**同家族最新代**。
- 已有实例：用 **AWS Compute Optimizer** 看建议；结论分为 **Under-provisioned / Over-provisioned / Optimized / None**。

**课上活动对应关系（直接记）**  
Transactional databases → **I**；Small dev environments → **T**；Gaming servers → **M**；In-memory caches → **R**；Image/video generation → **Inf2**；Machine learning → **P**；Batch processing → **C**。

---

### 5. EC2 存储（EBS / Instance Store / EFS / FSx）

| 存储 | 可作根卷？ | 单实例数据卷？ | 多 Linux 实例共享？ | 多 Windows 实例共享？ |
|---|---|---|---|---|
| Amazon EBS | ✅（仅 SSD-backed） | ✅ | ❌ | ❌ |
| Instance store | ✅ | ✅ | ❌ | ❌ |
| Amazon EFS | ❌ | ❌ | ✅ | ❌ |
| Amazon FSx for Windows File Server | ❌ | ❌ | ❌ | ✅ |

**Instance store**
- 物理上挂在宿主机的**临时块存储**；HDD/SSD（含 NVMe）。
- 数据在 **stop/terminate 时丢失，reboot 保留**。
- 适合：buffers、cache、scratch data 等临时数据。

**Amazon EBS**
- **网络附加的持久化块存储**；可在同 AZ 内挂到任意实例。
- 独立于实例生命周期；可加密；可做 **snapshot**（保存在 S3）；用于独立数据库、通用应用数据。
- 卷类型：
  - SSD-backed（面向 IOPS）：**gp2** 通用 SSD（默认，适合多数工作负载，可作 boot volume）；**io1** 最高性能 SSD（关键业务、数据库、事务型负载，可作 boot volume）。
  - HDD-backed（面向吞吐）：**st1** 吞吐优化 HDD（流式、大数据、数据仓库、日志）；**sc1** 冷 HDD（最低成本、不常访问数据）。HDD 卷**不能**作 boot volume。
  - 注：若你的新版 PDF 把卷类型更新成 gp3/io2 等，逻辑不变：gp = 通用，io = 高性能 IOPS。
- **EBS-optimized**：为 EBS 提供专用网络带宽，减少 I/O 与其他流量争用，提升吞吐/稳定性；支持的实例类型可自动或手动启用。

**Amazon EFS**
- 面向 **Linux** 的共享文件存储；**NFSv4** 协议；完全托管、容量自动弹性扩展（可达 PB 级）。
- 多个 EC2 可同时挂载；**Standard** 跨多 AZ（每个 AZ 一个 mount target），**One Zone** 只在单 AZ、更便宜（约 47% 更低）但耐久性/可用性较低。
- 用例：home directories、企业应用文件、开发测试、数据库备份、Web/CMS、媒体工作流、大数据分析。

**FSx for Windows File Server**
- 面向 Windows 的完全托管共享文件存储；**SMB**、NTFS、Active Directory、DFS。
- 适合多 Windows 实例共享；用例包括用户目录、lift-and-shift、媒体、数据分析、Web/CMS、开发环境。

**Key takeaway**
- 根卷 → instance store 或 SSD-backed EBS。
- 单实例数据卷 → instance store 或 EBS。
- 多 Linux 实例共享 → **EFS**。
- 多 Windows 实例共享 → **FSx for Windows File Server**。

---

### 6. User data、metadata、AMI 部署模型和 placement groups

**User data**
- 启动实例时提供的初始化脚本（shell script 或 cloud-init directive），以 root/Administrator 执行，在实例对网络可用之前运行。
- 可更新软件、安装软件、启动 Web 服务、拉取密钥等。
- Linux 日志：`/var/log/cloud-init-output.log`；Windows 日志：`C:\ProgramData\Amazon\EC2-Windows\Launch\Log\UserdataExecution.log`。
- Windows 由 EC2Launch（Windows 2016+）或 EC2Config（旧版）处理。
- **默认只在实例第一次启动时运行**。若要在运行中的实例上修改并重跑：
  1. stop 实例；
  2. 修改 user data；
  3. 删除 `config_scripts_user` 文件；
  4. 重启实例，或运行 `/var/lib/cloud/instance/scripts/part-001`。
  跳过第 3 步修改不会生效。
- 如果手动运行了额外命令，**最佳实践是同步更新 user data**，便于留档和复用。

**Instance metadata**
- 在实例内部访问：`http://169.254.169.254/latest/meta-data/`（link-local 地址，只在实例内有效）。
- 可获取 instance ID、MAC、public hostname、public/private IP 等；user data 可在 `/latest/user-data` 获取。

**AMI 部署模型（了解）**
- **Basic**：仅 OS 的基础镜像，配置灵活、构建快、启动慢。
- **Silver**：预装部分软件，手动/user data 补剩余配置，兼顾启动速度与构建时间。
- **Golden**：全部配置烘焙进镜像，实例行为完全一致、启动快，但构建慢、AMI 生命周期较短、回滚要提前考虑。

**Placement groups（PDF 有，老师清单未强调）**
- **Cluster**：实例紧密放置在一个 AZ，追求低延迟/高网络性能。
- **Partition**：实例分组，不同 partition 不共享底层硬件，适合分布式/大数据系统。
- **Spread**：少量实例分散在不同硬件，降低相关性故障。
- 一个实例只能属于一个 placement group；host tenancy 的实例不能加入。

---

### 7. EC2 购买/计费与容量预留

| 方式 | 关键点 | 适合场景 |
|---|---|---|
| **On-Demand** | 按秒/小时付费，无长期承诺，最灵活 | 突发、实验、短期、不可预测 |
| **Reserved Instances** | 1 年或 3 年承诺，享显著折扣 | 稳定、长期运行的负载 |
| **Savings Plans** | 承诺每小时用量（1/3 年），更灵活 | 需要折扣但保留灵活性 |
| **Spot Instances** | 用闲置容量，折扣大；AWS 可中断，提前 **2 分钟**通知 | 容错、可中断、无状态、非时间敏感 |
| **Dedicated Instances** | 单租户硬件；按实例计费 | 合规/隔离要求 |
| **Dedicated Hosts** | 独享物理服务器；按主机计费，可见 socket/core/host ID，支持 affinity、自带许可证 | 许可证绑定、合规、物理机控制 |

**Savings Plans 两种**
- **Compute Savings Plans**：最灵活，可跨 EC2/Lambda/Fargate、Region、实例家族。
- **EC2 Instance Savings Plans**：绑定某个 Region 和实例家族，但**可在家族内改实例大小**；折扣更深。  
  **典型题**：长期稳定、同一家族但旺季要升 size → **EC2 Instance Savings Plans**。

**Capacity Reservations（容量预留）**
- **On-Demand Capacity Reservations**：为特定 AZ 预留容量，保证需要时能拿到；适合高可用/合规/灾备等需要容量保证的 workload。
- **EC2 Capacity Blocks for ML**：为未来某段时间预留 GPU 实例，适合 ML 训练/实验。
- **和 Reserved Instances 区分**：Reserved 主要解决价格/承诺；要**保证某个 AZ 的具体容量**选 Capacity Reservations。

**成本优化组合**
- 稳定 workload → Reserved Instances / Savings Plans。
- 有状态、突发 workload → On-Demand。
- 容错、无状态、灵活 workload → Spot。
- 三者组合使用，而不是只用一种。

**Per-second billing**：On-Demand、Reserved、Spot 运行 Amazon Linux/Ubuntu 时支持按秒计费（Spot 最低 60 秒）。

---

### 8. AWS Well-Architected Framework（六个 pillars）

1. **Operational Excellence**（运营卓越）
2. **Security**（安全）
3. **Reliability**（可靠性）
4. **Performance Efficiency**（性能效率）
5. **Cost Optimization**（成本优化）
6. **Sustainability**（可持续性）

**Module 5 强调的最佳实践（对应 pillars）**
- Security：自动化计算防护；控制所有层流量；使用 security group；使用 Silver/Golden AMI 锁定配置。
- Performance Efficiency：选择最适合的 compute 选项；合理配置并 right-size。
- Cost Optimization：选对资源类型/大小/数量；选对定价模型。
- Sustainability：用最少硬件；选环境影响最小的实例类型；尽量用托管服务。

**Key takeaway**：Automate compute protection；scale the best compute options；right-size；选对资源/数量；选对定价模型；用最少硬件；选低影响实例。

**⛔ 老师标注：末尾 summary 的最后 3 页不看**；但上面的 key takeaways 仍建议会。

---

## Module 6：Adding a Database Layer

### 0. 一句话框架

作为架构师，先理解 **业务/工作负载与数据模型**，再在 **关系型 vs 非关系型、自建 vs 托管、实例/容量规划、RDS/Aurora/DynamoDB/purpose-built** 之间做权衡；同时考虑安全、备份、迁移和成本。

---

### 1. 数据库层要考虑什么

**四个核心考虑**
- **Scalability**：需要多少吞吐？能否扩展？
- **Storage requirements**：数据量是 GB、TB 还是 PB 级？
- **Data characteristics**：数据模型（关系/结构化/半结构化/图/时序）、访问模式、是否需要低延迟、单条记录大小。
- **Durability**：需要多高的持久性、可用性、可恢复性？是否有数据驻留/合规要求？跨地域冗余会增加成本。

**Capacity planning（容量规划）三步**
1. 分析当前存储容量。
2. 预测未来容量需求。
3. 决定用 **横向扩展、纵向扩展，还是两者结合**。

- **Vertical scaling（向上扩展）**：升级单台服务器的 CPU/内存/存储，通常复杂且可能停机。
- **Horizontal scaling（向外扩展）**：增加数据库运行的服务器数量，通常不停机。
- 要持续监控并迭代。

**Key takeaway**
- 选数据库看 scalability、storage、data characteristics、cost、durability，以及容量规划。
- 关系型：严格 schema、通常纵向扩展、数据完整性、适合结构化表格数据。
- 非关系型：灵活 schema、横向扩展、灵活性/可扩展性高，适合半结构化/非结构化数据。
- 托管服务下，客户主要负责 **应用和查询优化**。

---

### 2. 关系型 vs 非关系型

| 特征 | 关系型数据库 | 非关系型数据库（NoSQL） |
|---|---|---|
| 结构 | 列和行的表格 | key-value、document、graph、wide-column、in-memory、search 等 |
| Schema | 严格 | 灵活 |
| 优点 | 易用、数据完整性、减少冗余存储、SQL 通用语言 | 灵活、可扩展、高性能 |
| 用例 | 从本地关系型迁移；OLTP 事务处理 | 缓存层、JSON 文档、单毫秒级读取、高吞吐读写 |
| 优化 | 结构化表格数据，通过 join 支持复杂的一次性查询 | 针对特定数据模型和访问模式优化 |

- 关系型通常是 **ACID**：Atomic（原子性）、Consistent（一致性）、Isolated（隔离性）、Durable（持久性）。
- 非关系型内部分类：**key-value、document、graph、wide-column、in-memory、search**。
- 两种都能横向/纵向扩展；**选择取决于访问模式，而不是 SQL/NoSQL 偏好**。
- AWS 关系型：**Amazon RDS（含 Aurora）**；非关系型：**DynamoDB、Neptune、ElastiCache** 等。

---

### 3. 托管服务的责任划分（menor responsabilidad）

| 任务 | 本地部署 | 在 EC2 上自建 | 托管 AWS 数据库（RDS/Aurora） |
|---|---|---|---|
| 机房、供电、HVAC、网络 | 客户 | AWS | AWS |
| 机架、服务器维护 | 客户 | AWS | AWS |
| OS 安装/补丁 | 客户 | 客户 | AWS |
| 数据库安装/补丁 | 客户 | 客户 | AWS |
| 数据库备份、高可用、扩展 | 客户 | 客户 | AWS（内置/可配置） |
| 应用/查询优化 | 客户 | 客户 | **客户** |

**结论：越往托管服务走，客户责任越少；但应用/查询优化和配置选择始终是客户责任。** 安全仍是 shared responsibility。

---

### 4. Amazon RDS

**是什么**
- 完全托管的**关系型数据库服务**，可部署和扩展关系型数据库。
- 支持 **7 种引擎选项**：Aurora（MySQL 兼容）、Aurora（PostgreSQL 兼容）、RDS for MySQL、MariaDB、PostgreSQL、Oracle、SQL Server。
- 底层使用 **EBS** 存数据库和日志。
- AWS 自动处理：**provisioning、打补丁、备份、恢复、故障检测与修复**。
- 实例是隔离的数据库环境，可包含多个用户创建的数据库。

**Benefits**
- **Lower administrative burden**：不用自己装数据库软件/管理基础设施。
- **Highly scalable**：可调整计算和内存资源。
- **Available and durable**：自动备份、快照、自动主机替换、Multi-AZ、读副本。
- **Secure and compliant**：放在 VPC 私有子网、安全组、IAM、加密、合规。

**架构与高可用**
- **Multi-AZ**：同步复制到备用实例，故障时自动 failover → 高可用。
- **Read replicas**：异步复制，用于读扩展 → 高可扩展性。
- 注意：Multi-AZ 的目的不是读扩展；读副本也不是自动故障转移的首选。
- 数据库放在私有子网，不用 public subnet。

**RDS 实例类型**
- General purpose：T、M 家族（如 T4g、T3、M6g、M5）。
- Memory-optimized：R、X 家族（如 R6g、R5、X2g、X1E）。
- 升级时先判断瓶颈是 CPU 还是内存：
  - m6g.large → m6g.xlarge 是加 CPU/整体规格；
  - m6g.large → r6g.large 可能更偏内存。
- 不是所有实例类型在所有引擎/版本/AZ 都可用。

**安全最佳实践**
- 放在**私有 VPC** 中，控制网络访问。
- 用 **IAM** 管理对 RDS 资源的操作权限。
- 用 **security groups** 限制哪些 IP/实例可连接。
- 用 **SSL/TLS** 加密传输（MySQL、MariaDB、PostgreSQL、Oracle、SQL Server）。
- 用 **AWS KMS** 加密静态数据：数据库实例、日志、备份、快照。
- 使用数据库引擎自带的用户权限/认证机制。

**RDS 案例分析：银行交易**
- 适合 **OLTP**，高并发、可靠地存储和更新事务数据。
- 例如存款/取款记录，每条交易有唯一 ID、日期、描述、类型、金额。

**Aurora**
- 兼容 MySQL 和 PostgreSQL 的云原生关系型数据库；由 RDS 管理。
- **最高 5× MySQL / 3× PostgreSQL 性能**，约 **1/10 成本**（课程表述，注意“up to”）。
- 分布式、容错、自愈存储，单数据库实例存储可自动扩展到 **64 TiB**。
- 最多 **15 个低延迟读副本**、**PITR**、持续备份到 S3、跨 **3 个 AZ** 复制。
- Cluster：**primary instance**（读写，1 个）+ **Aurora replicas**（只读，最多 15 个）；共享 cluster volume；每个 AZ 一份数据；副本可位于不同 AZ，支持自动 failover 和 failover priority。
- **Aurora Serverless**：按需自动扩缩的 Aurora 配置；不用管理数据库实例；自动启动、停止、扩缩容；适合**可变负载、新应用、开发测试、容量规划**。v2 支持细粒度扩缩，可与 provisioned 实例混用，无需新建集群/实例。
- **关键数字**：Aurora 最多 15 个读副本、64 TiB 自动扩缩、3 AZ 复制。

**RDS Proxy**
- 完全托管、高可用的数据库代理，位于应用和数据库之间。
- 作用：
  1. **连接池（connection pooling）**：复用连接，减少到达数据库的连接数，提升扩展性，防止连接耗尽。
  2. **更快 failover**：保留应用连接、排队事务，并将流量切换到新实例；Multi-AZ 故障切换时间最多可缩短 **66%**。
  3. **简化认证**：支持 IAM 认证，把凭据存在 **AWS Secrets Manager**；无需把密码写进代码。
- 支持的引擎：Aurora MySQL/PostgreSQL、RDS MariaDB/MySQL/PostgreSQL/SQL Server（按本 PDF；Oracle 不支持）。
- 典型场景：连接数过多、Lambda/Serverless 等频繁开关连接、应用自身没有连接池、长时间保持大量连接。

**备份与恢复**
- **Automated backups**
  - 每天在备份窗口自动做全量快照，事务日志约每 **5 分钟**捕获。
  - 可做 **point-in-time recovery（PITR）**。
  - 保留期默认 **7 天**，可设到 **35 天**。
  - 不能直接共享给其他 AWS 账户；要先复制成手动快照。
- **Database snapshots**
  - 用户手动发起的备份，可恢复到已知状态。
  - 会一直保留，直到用户明确删除。
  - 可以共享给其他账户，也可复制到其他 Region/账户（复制后成为手动快照）。
- 自动备份和手动快照都存放在 RDS 管理的 S3 桶中。
- **跨区域**：可把快照和事务日志复制到目标 Region，提升灾备能力；也可创建跨 Region read replica。
- **加密**
  - 静态：使用 **AWS KMS** 密钥（AES-256）；RDS 加密实例会同时加密日志、备份、快照。
  - 传输中：SSL/TLS。
  - 已加密实例的解密对应用透明，性能影响很小。
  - 要把**未加密**数据库变成加密备份：**对未加密实例做快照 → 复制快照时启用加密 → 用加密快照恢复新实例**。

**Key takeaway**
- RDS 托管常见关系型引擎；Aurora 是云原生关系型引擎；Aurora Serverless 按需扩缩。
- RDS 提供优化过的实例类型；性能、扩展、failover、存储、高可用、备份、版本共同决定引擎选择。
- RDS Proxy、备份、加密是本章操作题/选择题重点。

---

### 5. Amazon DynamoDB

- **完全托管、无服务器、NoSQL**；支持 **key-value 和 document** 数据模型。
- 灵活 schema，每个 item 可有不同属性；单毫秒级响应；表可自动扩缩；零管理。
- 内置加密、持续备份；使用 IAM 认证（没有用户名/密码）。
- **用例**：互联网级应用（用户内容元数据、缓存、高并发）、媒体元数据存储、游戏平台（玩家资料、会话历史、排行榜、百万并发）。
- **功能**：
  - Secondary indexes（GSI/LSI）提供多种查询方式；
  - **DynamoDB Streams**：按时间顺序捕获 item 级变更，近实时，适合事件驱动；
  - **Global tables**：多 Region、多活（multi-active）复制；
  - 静态数据默认加密；
  - **PITR** 可恢复到过去 **35 天内任意一秒**；
  - 细粒度访问控制。
- **数据模型**：table → items → attributes。item 是唯一可识别的属性组；attribute 是基本数据元素。
  - 必须有 **partition key（hash key）**；
  - **sort key 可选**；
  - 只有 partition key = simple primary key；partition key + sort key = composite primary key；
  - 其他属性可有 0 个或多个。
- **GSI vs LSI**

| | Global Secondary Index (GSI) | Local Secondary Index (LSI) |
|---|---|---|
| Partition key | 可与基表不同 | **必须与基表相同** |
| Sort key | 可与基表不同 | 可与基表不同 |
| 创建/删除 | 随时（以基表存在为前提） | **只能随表创建，不能后加/删** |
| 数量上限 | 20 个/表 | 5 个/表 |
| 容量 | 单独配置容量 | 与基表共享读容量 |
| 一致性 | 仅最终一致 | 最终一致或强一致 |
| 用途 | 新的访问模式 | 同一 partition 下的不同排序/强一致需求 |

- **Global tables**：多 Region 多活，任一 Region 可读写，自动跨 Region 复制，适合全球低延迟应用。
- **安全**：预防性（IAM roles/policies、最小权限、细粒度条件、VPC endpoint）和检测性（CloudTrail、AWS Config rules、KMS key usage monitor）。
- 注意与 RDS 的区别：DynamoDB 是 **NoSQL、serverless**；不需要管理实例，没有多 AZ/读副本/数据库引擎这些传统概念（但底层跨 AZ 多副本）。
- **Key takeaway**：DynamoDB = managed serverless NoSQL，key-value + document；GSI/LSI；global tables；加密 + PITR。

---

### 6. Purpose-built databases（专用数据库）和完全托管选项

| 数据库 | 类型/关键词 | 典型用途 |
|---|---|---|
| **Amazon Redshift** | 数据仓库、OLAP、列式存储、PB 级；有 Serverless 选项 | 报表、分析、数据仓库；不支持 read replicas（样本题考点） |
| **Amazon DocumentDB** | MongoDB 兼容、JSON 文档数据库 | CMS、客户资料、半结构化/动态文档 |
| **Amazon Keyspaces** | Apache Cassandra 兼容、wide-column | 高写入量、毫秒级延迟、金融交易监测、设备维护 |
| **Amazon MemoryDB for Redis** | durable in-memory、Redis 兼容 | 缓存、游戏排行榜、银行交易等超低延迟 |
| **Amazon Neptune** | 图数据库（nodes + edges） | 推荐引擎、欺诈检测、知识图谱、药物研发、社交网络 |
| **Amazon Timestream** | 时序数据库、内置 SQL 时序函数 | IoT 趋势分析、按时间分析绩效；Serverless |
| **Amazon Quantum Ledger Database (QLDB)** | ledger、不可变、可加密验证的交易日志 | 财务交易、理赔历史等需要审计追溯的场景 |

- 选择方法：看 **suitable workloads、data model、features/benefits、common use cases**。
- 核心思想：**选对工具（right tool for the job）**，对应 Well-Architected 的 **Performance Efficiency** 支柱。
- 全托管 purpose-built 服务：DocumentDB、Keyspaces、MemoryDB、Neptune、Timestream、QLDB；Redshift 是数据仓库，通常单列。

> ⛔ 老师标注 **(65–74) NO**：按常见 v3 页码，这一段主要落在 purpose-built 数据库的逐项详解附近。上面的总表/一句话用途保留；如果老师明确说该页段不看，就不要深入背每个服务的 workload/data model 全部细节。以你 PDF 的 65–74 实际标题为准。

---

### 7. 迁移数据库：AWS DMS（老师要求：知道它是什么，poco más）

- **AWS Database Migration Service (AWS DMS)**：托管的**迁移与复制服务**，把数据库/分析工作负载迁移到 AWS 或在 AWS 内迁移。
- 源和目标称为 **endpoints**；至少一个 endpoint 在 AWS 上。
- 支持同构和异构迁移；支持关系型、NoSQL、分析、数据仓库；迁移时源数据库可继续运行，减少停机；可按需/定时复制。
- **不能**从本地数据库迁到另一个本地数据库。
- **Homogeneous（同构）**：源和目标用相同数据库引擎（如本地 MySQL → RDS MySQL）。同构数据迁移是 serverless，使用原生数据库工具做同类迁移。
- **Heterogeneous（异构）**：源和目标使用不同引擎；需要转换 schema/代码。
- 工具：
  - **AWS DMS**：迁移/复制数据，需要 replication instance、endpoints、tasks。
  - **AWS Schema Conversion Tool (SCT)**：独立应用，把源 schema/SQL 代码转成目标等价物；无法自动转换的对象会标为 action items。
  - **AWS DMS Schema Conversion**：由 DMS 提供的托管 schema 转换工作流，替代 SCT。
  - **AWS DMS Fleet Advisor**：自动盘点/评估本地数据库和分析服务器，发现迁移路径与目标实例建议。
- 典型用例：数据库迁移到 RDS/Aurora；把数据库数据复制到 **Amazon S3 数据湖**；汇总到 Redshift 数据仓库。
- 迁移实验（Café v3）：从 EC2 上的自建 MariaDB 迁移到私有子网中的 RDS，应用连接改成 RDS endpoint。
- **Key takeaway**：DMS 迁数据；SCT/DMS Schema Conversion 做异构 schema/代码转换；Fleet Advisor 做发现评估。

---

### 8. Module 6 的 Well-Architected 与总结

- 作为架构师：先评估可用的数据库选项再选择；有效保护基础设施，确保数据持久、安全。
- **Performance Efficiency**：用数据驱动的架构选择；评估权衡；把成本纳入架构决策；按数据特征和访问模式选择存储/数据库。
- **Security**：保护静态数据（encryption at rest）；用 KMS 做安全的密钥管理；RDS/DynamoDB 用 KMS 加密。
- **Cost Optimization**：根据数据选择正确的资源类型/大小/数量；Aurora/Aurora Serverless 等可用于避免过度配置。
- **Key takeaway**：性能效率（数据特征/访问模式）、安全（KMS 密钥管理/静态加密）、成本（正确选型）三者并重。

---

## 高频对比 / 易错点（考前必看）

1. **Reserved Instances vs Capacity Reservations**：前者偏向折扣/承诺；后者（ODCR）保证特定 AZ 容量。看到“guarantee capacity in a specific AZ”优先 ODCR。
2. **EC2 Instance Savings Plans vs Compute Savings Plans**：同一 Region、同一家族、只改 size → EC2 Instance Savings Plans；要跨服务/Region/家族灵活 → Compute Savings Plans。
3. **Spot**：可中断，提前 2 分钟通知；只适合容错、无状态、灵活负载。
4. **M5 的存储**：EBS 网络附加持久化、单 AZ、可快照；instance store 本地临时，stop 丢失；EFS 多 Linux 共享；FSx Windows 共享。
5. **AMI**：重复性/复用性/可恢复性；HVM 最好；EBS-backed 能 stop、能改类型、根设备可达 16 TiB；instance-store-backed 不能 stop、不能改类型、根设备最大 10 GiB。
6. **User data**：只在第一次启动运行；改完要 stop → edit → delete `config_scripts_user` → restart/run part-001。Instance metadata 是 `169.254.169.254`。
7. **Multi-AZ vs Read Replica**：Multi-AZ = 同步、自动故障转移、可用性；read replica = 异步、读扩展。两者不是一回事。
8. **RDS Proxy ≠ RDS**：是应用和数据库之间的代理；关键词是连接池 + 更快 failover + IAM/Secrets Manager。
9. **Automated backup vs snapshot**：自动备份做 PITR（默认 7 天，最多 35 天，不可直接共享）；手动快照直到删除才消失，可共享；自动备份共享前先复制成手动快照。
10. **加密未加密数据库**：先 snapshot → copy 时启用加密 → 用加密副本 restore；不要直接给原实例“打开加密开关”。
11. **DynamoDB GSI vs LSI**：GSI 可换 partition key、随时增减、只最终一致、独立容量、上限 20；LSI 同 partition key、只能建表时创建、上限 5、支持强一致、共享基表读容量。
12. **DMS vs SCT**：DMS 搬数据；SCT（或 DMS Schema Conversion）转换异构 schema/代码；Fleet Advisor 做发现评估。
13. **Aurora 关键数字**：最多 15 个读副本、64 TiB 自动扩展、跨 3 AZ、5× MySQL / 3× PostgreSQL、1/10 成本、RDS Proxy failover 最多快 66%。
14. **样本题**：同一家族、Region、长期但偶发升 size → EC2 Instance Savings Plans；需要高可用 OLTP + 8 TB 起 + 8 个 read replicas + 可扩展 → Aurora。
15. **Purpose-built 对应关系**：Redshift-OLAP/数仓；DocumentDB-JSON/MongoDB；Keyspaces-Cassandra/wide-column；MemoryDB-Redis/内存；Neptune-图；Timestream-时序；QLDB-ledger。

---

## 最后冲刺：必须能默写的清单

### Module 5
- [ ] 5 类 compute 服务及区别
- [ ] EC2 的 8 步启动流程
- [ ] AMI 的 3 项内容 + 3 个好处（Repeatability / Reusability / Recoverability）
- [ ] EBS-backed vs instance-store-backed 对比
- [ ] instance type 命名（c7gn.xlarge 各段含义）+ 6 大类型家族
- [ ] EBS / instance store / EFS / FSx 的共享与持久性对比
- [ ] user data 的特点 + 修改重跑步骤
- [ ] EC2 pricing 5 种模型 + Capacity Reservations
- [ ] 6 个 Well-Architected pillars + 本章最佳实践

### Module 6
- [ ] 数据库 4 个考虑因素 + capacity planning 3 步
- [ ] relational vs non-relational 对比 + ACID
- [ ] 本地 / EC2 / managed 的责任划分
- [ ] RDS 7 种引擎、4 个 benefits、Multi-AZ vs read replica
- [ ] Aurora 关键数字 + Aurora Serverless 适用场景
- [ ] RDS Proxy 三点作用
- [ ] Automated backups vs snapshots + 加密未加密数据库的步骤
- [ ] DynamoDB：无服务器 NoSQL、GSI vs LSI、global tables
- [ ] 7 个 purpose-built 数据库的一一对应
- [ ] DMS / SCT / Fleet Advisor 各自作用

---

## 西语考试关键词速查

- cómputo = compute；instancia = instance；imagen = image
- almacenamiento = storage；volumen = volume；sistema de archivos = file system
- instantánea / snapshot = snapshot；copia de seguridad / respaldo = backup
- cifrado = encryption；en reposo = at rest；en tránsito = in transit
- réplica de lectura = read replica；zona de disponibilidad = Availability Zone
- plan de ahorro = Savings Plan；instancia reservada = Reserved Instance
- capacidad reservada = Capacity Reservation；instancia puntual = Spot Instance
- base de datos gestionada = managed database；sin servidor = serverless
- escalar verticalmente = scale vertically；escalar horizontalmente = scale horizontally

---

### 参考来源（用于核对内容和版本）
- [ACAv3 Module 5 Student Guide v3.0.3（公开镜像）](https://github.com/bharath-ganga/AWS-Academy-Cloud-Architecting/blob/main/Module%205%20Adding%20a%20Compute%20Layer%20Using%20Amazon%20EC2.pdf)
- [ACAv3 Module 6 Student Guide v3.0.0（公开镜像）](https://github.com/bharath-ganga/AWS-Academy-Cloud-Architecting/blob/main/Module%206%20Adding%20a%20Database%20Layer.pdf)
- [ACAv3 Module 6 Student Guide v3.0.3（西语版，Scribd 页面显示 103 页）](https://es.scribd.com/document/1042928207/200-ACACAD-30-LA-M06SG)

> 你提供的 Canvas 链接需要登录，且本环境的浏览器操作受权限限制；以上总结用同课程同版公开学生指南核对章节内容。你的 Module 6 如果是 108 页新版，页码可能与我参考的版本不同；老师列出的核心考点（RDS、Aurora、Proxy、备份、加密、DynamoDB、purpose-built、DMS）均已被覆盖。若你发现某一页内容和上面不同，以你手上的 108 页 PDF 为准。
